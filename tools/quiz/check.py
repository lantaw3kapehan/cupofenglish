#!/usr/bin/env python3
"""Accuracy check for the After-Class Quiz sources (tools/quiz/src/*.txt).
Run: python3 tools/quiz/check.py [codes]   (no codes = all books). Prints each problem with its line number.
It catches mechanical problems; it cannot judge whether an answer is pedagogically right, so teachers still spot-check one unit per book."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'src')
def norm(s): return re.sub(r"[^a-z0-9' ]", '', s.lower().replace('’', "'")).strip()
def stem(w): w = norm(w); return re.sub(r'(ing|ed|es|s|ly)$', '', w) if len(w) > 4 else w
def check(code):
    out = []; lesson = None; seen_v = {}; seen_d = {}; seen_t = {}; seen_m = {}
    for n, raw in enumerate(open(os.path.join(SRC, code + '.txt'), encoding='utf-8'), 1):
        line = raw.strip()
        if not line or line.startswith('#'): continue
        k, P = line[0], [x.strip() for x in line[1:].split('|')]
        bad = lambda m: out.append(f'{code}:{n} [{lesson}] {m}  «{line[:90]}»')
        if k == '@':
            lesson = P[0]; seen_v = {}; seen_d = {}; seen_t = {}; seen_m = {}; continue
        if k == 'v':
            w, form = (P[0].split('>') + [''])[:2]; s = P[1] if len(P) > 1 else ''
            if s.count('___') != 1: bad('gap sentence needs exactly one ___')
            if stem(w) in seen_v: bad(f'word "{w}" twice in this lesson')
            seen_v[stem(w)] = n
            rest = norm(s.replace('___', ' '))
            if stem(w) and re.search(r'\b' + re.escape(stem(w)), rest): bad(f'the answer "{w}" already shows in the sentence')
            if form and not norm(form).startswith(norm(w)[:3]): bad(f'form "{form}" does not look like "{w}"')
            if len(s) > 160: bad('sentence over 160 characters')
        elif k == 'd':
            w, m = P[0], (P[1] if len(P) > 1 else '')
            if not m: bad('no meaning')
            if stem(w) in seen_d: bad(f'"{w}" defined twice')
            seen_d[stem(w)] = n
            if len(stem(w)) > 2 and re.search(r'\b' + re.escape(stem(w)), norm(m)): bad(f'meaning gives away "{w}"')
        elif k == 't':
            if P[0] not in ('T', 'F', 'N'): bad('T/F/N must be T, F or N')
            st = norm(P[1] if len(P) > 1 else '')
            if st in seen_t: bad('same statement twice')
            seen_t[st] = n
        elif k == 'm':
            if len(P) < 4: bad('m needs skill | question | answer | wrong / wrong'); continue
            sk, q, a = P[0], P[1], P[2]; wrong = [x.strip() for x in P[3].split('/') if x.strip()]
            if sk not in ('Grammar', 'Vocabulary', 'Reading', 'Listening'): bad(f'unknown skill "{sk}"')
            if len(wrong) < 2: bad('fewer than 2 wrong options')
            opts = [norm(x) for x in [a] + wrong]
            if len(set(opts)) != len(opts): bad('two options are the same')
            if norm(a) in [norm(x) for x in wrong]: bad('answer is also in the wrong list')
            if '___' in q and q.count('___') != 1: bad('question has more than one ___')
            if norm(q) in seen_m: bad('same question twice')
            seen_m[norm(q)] = n
            if '___' in q and norm(a) and len(norm(a)) > 3 and norm(a) in norm(q.replace('___', ' ')): bad('answer already shows in the question')
            if max(len(x) for x in [a] + wrong) > 3 * max(8, min(len(x) for x in [a] + wrong)): bad('one option is much longer than the others (gives it away)')
        elif k == 's':
            if len(line) < 12: bad('speaking prompt too short')
        else: bad(f'unknown line type "{k}"')
    return out
codes = sys.argv[1:] or sorted(f[:-4] for f in os.listdir(SRC) if f.endswith('.txt'))
allp = []
for c in codes:
    p = check(c); allp += p; print(f'{c}: {len(p)} to check')
print('\n'.join(allp))
