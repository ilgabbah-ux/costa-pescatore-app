#!/usr/bin/env python3
"""Crea files.json: l'elenco dei file del gioco con la loro impronta (hash).
L'app Android lo legge all'avvio e scarica solo i file cambiati.
Uso: python3 tools/manifest.py   (lo fa anche GitHub da solo a ogni modifica)."""
import hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = ['index.html', 'game.js', 'style.css', 'manifest.webmanifest', 'balance.json']
DIRS = ['assets']

def h(path):
    with open(path, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()[:16]

def main():
    out = {}
    for f in FILES:
        out[f] = h(os.path.join(ROOT, f))
    for d in DIRS:
        for base, _, names in os.walk(os.path.join(ROOT, d)):
            for n in names:
                if n.startswith('.'):
                    continue
                full = os.path.join(base, n)
                out[os.path.relpath(full, ROOT).replace(os.sep, '/')] = h(full)
    game = open(os.path.join(ROOT, 'game.js'), encoding='utf-8').read()
    m = re.search(r"const VERSION = '([^']+)'", game)
    data = {'v': m.group(1) if m else '?', 'files': dict(sorted(out.items()))}
    txt = json.dumps(data, indent=0, separators=(',', ':')) + '\n'
    path = os.path.join(ROOT, 'files.json')
    old = open(path).read() if os.path.exists(path) else ''
    if old != txt:
        open(path, 'w').write(txt)
        print('files.json aggiornato:', data['v'], len(out), 'file')
    else:
        print('files.json già aggiornato')

if __name__ == '__main__':
    sys.exit(main())
