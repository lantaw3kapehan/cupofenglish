#!/usr/bin/env python3
"""Build games/quiz/<book>.js from src/<book>.txt (After-Class Quiz content)."""
import json, re, sys, os  # usage: python3 tools/quiz/build.py ref re1
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'src'); OUT = os.path.join(HERE, '..', '..', 'games', 'quiz')
META = {
  'ref': ('Reading Explorer Foundation', 'teen', 'Lesson'),
  're1': ('Reading Explorer 1', 'teen', 'Lesson'),
  're2': ('Reading Explorer 2', 'teen', 'Lesson'),
  're3': ('Reading Explorer 3', 'teen', 'Lesson'),
  'odf1': ('Oxford Discover Futures 1', 'teen', 'Lesson'),
  'pw1': ('Pathways 1', 'adult', 'Lesson'),
  'pw3': ('Pathways 3', 'adult', 'Lesson'),
  'dk1': ('English for Everyone · Level 1', 'adult', 'Lesson'),
  'dk2': ('English for Everyone · Level 2', 'adult', 'Lesson'),
}
def build(code):
    name, mode, lw = META[code]
    units, cur, errs = [], None, []
    for n, raw in enumerate(open(os.path.join(SRC, code + '.txt'), encoding='utf-8'), 1):
        line = raw.rstrip('\n').strip()
        if not line or line.startswith('#'): continue
        k, rest = line[0], line[1:].strip()
        P = [x.strip() for x in rest.split('|')]
        if k == '@':
            ul = P[0].split(); u, l = ul[0], (ul[1] if len(ul) > 1 else '')
            un = next((x for x in units if x['n'] == u), None)
            if not un: un = {'n': u, 't': P[1], 'l': []}; units.append(un)
            cur = {'id': l, 't': P[2] if len(P) > 2 else P[1], 'v': [], 'd': [], 't2': [], 'm': [], 's': []}; un['l'].append(cur); continue
        if cur is None: errs.append(f'{n}: no lesson'); continue
        if k == 'v':
            w, form = (P[0].split('>') + [None])[:2]
            if '___' not in P[1]: errs.append(f'{n}: no gap'); continue
            cur['v'].append([w.strip(), (form or '').strip(), P[1]])
        elif k == 'd': cur['d'].append([P[0], P[1]])
        elif k == 't':
            if P[0] not in ('T', 'F', 'N'): errs.append(f'{n}: bad T/F/N'); continue
            cur['t2'].append([P[0], P[1]])
        elif k == 'm':
            if len(P) < 4: errs.append(f'{n}: m needs 4 parts'); continue
            wrong = [x.strip() for x in P[3].split('/') if x.strip()]
            if P[2] in wrong: errs.append(f'{n}: answer in wrong list')
            cur['m'].append([P[0], P[1], P[2], wrong])
        elif k == 's': cur['s'].append(rest)
        else: errs.append(f'{n}: unknown {k}')
    for u in units:
        for l in u['l']:
            l['tf'] = l.pop('t2')
            if len(l['v']) < (3 if code.startswith('dk') else 4): errs.append(f"U{u['n']}{l['id']}: only {len(l['v'])} words")
            if len(l['tf']) < 2 and not code.startswith('dk'): errs.append(f"U{u['n']}{l['id']}: few T/F")
            if not l['s']: errs.append(f"U{u['n']}{l['id']}: no speaking")
    if errs: print('\n'.join(errs)); sys.exit(1)
    os.makedirs(OUT, exist_ok=True)
    data = {'id': code, 'name': name, 'mode': mode, 'lw': lw, 'units': units}
    js = '/* After-Class Quiz · ' + name + ' · built from the teacher\'s book by tools (quiz/build.py) */\nwindow.QZB=window.QZB||{};QZB[' + json.dumps(code) + ']=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(f'{OUT}/{code}.js', 'w', encoding='utf-8').write(js)
    q = sum(len(l['v']) + len(l['d']) + len(l['tf']) + len(l['m']) + len(l['s']) for u in units for l in u['l'])
    print(code, len(units), 'units', sum(len(u['l']) for u in units), 'lessons', q, 'items', len(js), 'bytes')
for c in sys.argv[1:]: build(c)
