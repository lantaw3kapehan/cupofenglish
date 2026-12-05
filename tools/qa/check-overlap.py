#!/usr/bin/env python3
# 3382 (Misty 5 Dec "so this does not become a cycle"): run the overlap checks before a release and stop it when a NEW overlap appears.
# Usage: python3 tools/qa/check-overlap.py stories|class [--update]
#   stories → storyoverlap.py (every page of every story) · class → classoverlap.py (Class Games and Talk of the Day in class view)
# Overlaps that are there on purpose (mouse on the lion, frogs on the lily pad …) are listed in overlap-baseline.json; --update rewrites it.
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.join(HERE, 'overlap-baseline.json')
which = sys.argv[1] if len(sys.argv) > 1 else 'stories'; update = '--update' in sys.argv
script = {'stories': 'storyoverlap.py', 'class': 'classoverlap.py'}[which]
r = subprocess.run([sys.executable, os.path.join(HERE, script)], capture_output=True, text=True, timeout=900)
lines = [l.strip() for l in r.stdout.splitlines() if l.strip()]
if r.returncode != 0 or not any(re.match(r'^(ISSUES|FINDINGS) \d+', l) for l in lines):
    print('overlap check could not run (' + which + '):', (r.stderr or r.stdout)[-600:]); sys.exit(0 if os.environ.get('OVERLAP_SOFT') else 1)
found = sorted({l for l in lines if not re.match(r'^(ISSUES|FINDINGS) ', l) and not l.startswith('talk:tabs')})
B = json.load(open(BASE)) if os.path.exists(BASE) else {}
if update:
    B[which] = found; json.dump(B, open(BASE, 'w'), indent=1, ensure_ascii=False); print('baseline', which, len(found)); sys.exit(0)
new = [l for l in found if l not in set(B.get(which, []))]
if new:
    print('NEW overlaps (' + which + '):'); [print('  ' + l) for l in new]; sys.exit(1)
print('Overlap check OK ·', which, '·', len(found), 'known, 0 new')
