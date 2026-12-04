# 3341 · builds dict/wn/<2 letters>.json — meanings, examples, synonyms and antonyms for the Look-up card.
# Source: Princeton WordNet 3.1 (WordNet licence, free to use with the notice in dict/LICENSE-WordNet.txt), via the npm package wordnet-db.
# Only the common words already in our ECDICT copy (school tag, Collins stars or Oxford 3000 flag) get an entry, so the files stay small.
# Senses marked vulgar, obscene, slur or disparaging in WordNet are left out, and a blocklist keeps unsuitable words away from young learners.
# Run: python3 tools/build-wn.py /path/to/wordnet-db/dict
import json, glob, os, re, sys, collections

SRC = sys.argv[1]
OUT = 'dict/wn'
POS = {'n': 'noun', 'v': 'verb', 'a': 'adjective', 's': 'adjective', 'r': 'adverb'}
FILES = {'n': 'noun', 'v': 'verb', 'a': 'adj', 'r': 'adv'}
BAD_USAGE = {'vulgarism', 'obscenity', 'ethnic_slur', 'disparagement', 'derogation', 'slang', 'colloquialism'}
BLOCK = set('''sex sexual sexy genitals genital penis vagina breast breasts nipple nude naked rape raped erotic orgasm intercourse copulate copulation
fuck fucking shit piss bitch bastard damn hell crap ass arse whore slut prostitute prostitution pimp porn pornography drug drugs cocaine heroin
marijuana kill killing murder suicide gun guns weapon drunk drunken booze testicle testicles condom lust seduce seduction fornicate masturbate
homosexual lesbian gay buttocks bum fart vomit puke idiot moron retard retarded queer rum beer wine alcohol alcoholic liquor whiskey cigarette
tobacco gamble gambling indian negro slave slaves warrior savage religious religion god gods church catholic catholics christian christ jesus bible
lent pray prayer muslim islam jewish jew buddhist buddha hindu satan devil heaven hindu mosque pope priest worship holy sacred sin'''.split())

# --- our common word list (ECDICT copy) ---
COMMON, ALLW, OX, EASY = set(), set(), set(), set()
for f in glob.glob('dict/en/*.json'):
    for k, v in json.load(open(f)).items():
        if k.startswith('@') or not isinstance(v, list):
            continue
        ALLW.add(k)
        tag = v[2] if len(v) > 2 else ''
        col = v[3] if len(v) > 3 else 0
        o = v[4] if len(v) > 4 else 0
        if (tag or col or o) and re.fullmatch(r'[a-z]+(-[a-z]+)?', k):
            COMMON.add(k)
            if o:
                OX.add(k)
            if o or (col or 0) >= 3:
                EASY.add(k)

# --- WordNet ---
SYN = {}   # (pos, offset) -> dict
for p, fn in FILES.items():
    for line in open(os.path.join(SRC, 'data.' + fn), encoding='utf-8', errors='replace'):
        if line.startswith('  '):
            continue
        head, _, gloss = line.partition(' | ')
        t = head.split()
        off, lex, ss = t[0], t[1], t[2]
        n = int(t[3], 16)
        words = [t[4 + 2 * i] for i in range(n)]
        i = 4 + 2 * n
        pc = int(t[i]); i += 1
        ptrs = []
        for _ in range(pc):
            ptrs.append((t[i], t[i + 1], t[i + 2], t[i + 3])); i += 4
        g = gloss.strip()
        parts = [x.strip() for x in g.split(';')]
        defs = [x for x in parts if not x.startswith('"')]
        exs = [x.strip('"').strip() for x in parts if x.startswith('"')]
        SYN[(p, off)] = {'ss': ss, 'w': words, 'ptr': ptrs, 'def': '; '.join(defs).strip(), 'ex': exs}

def key(pos, off):
    return ('a' if pos in 'as' else pos, off)

USAGE_WORDS = {}
def usage_bad(s):
    for sym, off, pos, st in s['ptr']:
        if sym == ';u':
            u = SYN.get(key(pos, off))
            if u and any(w.lower() in BAD_USAGE for w in u['w']):
                return True
    return False

def clean(w):
    return re.sub(r'\(.*?\)$', '', w).replace('_', ' ')

def ok_text(t):
    return not (set(re.findall(r'[a-z]+', t.lower())) & BLOCK)

KIDS = {}
for line in open('dict/wn-kids.txt', encoding='utf-8'):
    if line.startswith('#') or '|' not in line:
        continue
    w, y, a = [x.strip() for x in (line.rstrip('\n') + '||').split('|')[:3]]
    sy = [x.strip() for x in y.split(',') if x.strip()]
    an = [x.strip() for x in a.split(',') if x.strip()]
    o = KIDS.get(w, ([], []))
    KIDS[w] = (o[0] + [x for x in sy if x not in o[0]], o[1] + [x for x in an if x not in o[1]])
IDX = collections.defaultdict(list)   # lemma -> [(pos, offset)] in sense order per pos
for p, fn in FILES.items():
    for line in open(os.path.join(SRC, 'index.' + fn), encoding='utf-8', errors='replace'):
        if line.startswith(' '):
            continue
        t = line.split()
        lemma, pos = t[0], t[1]
        sc = int(t[2]); pcnt = int(t[3])
        offs = t[4 + pcnt + 2:]
        IDX[lemma].append((p, offs[:sc]))

out = collections.defaultdict(dict)
count = 0
for w in sorted(COMMON):
    if w in BLOCK:
        continue
    lists = IDX.get(w.replace('-', '_')) or IDX.get(w)
    if not lists:
        continue
    senses, syn, ant = [], [], []
    seen_def = set()
    # interleave: first senses of each part of speech, the most common pos first (by number of senses)
    lists = sorted(lists, key=lambda x: -len(x[1]))
    for rank in range(3):
        for p, offs in lists:
            if rank >= len(offs) or len(senses) >= 3:
                continue
            s = SYN.get((p, offs[rank]))
            if not s or usage_bad(s) or not ok_text(s['def']) or not all(ok_text(e) for e in s['ex'][:1]):
                continue
            d = s['def']
            if d in seen_def:
                continue
            seen_def.add(d)
            ex = next((e for e in s['ex'] if ok_text(e) and len(e) < 110 and re.search(r'\\b' + re.escape(w[:max(3, len(w) - 2)]), e.lower())), '')
            match = 1 if (w in KIDS and set(clean(x).lower() for x in s['w'] + [y for t in s['ptr'] if t[0] == '&' for y in (SYN.get(key(t[2], t[1])) or {'w': []})['w']]) & set(KIDS[w][0])) else 0
            senses.append([POS[s['ss']][0] if s['ss'] != 's' else 'a', d[0].upper() + d[1:] if d else d, ex, match])
            if rank == 0 and p == lists[0][0]:
                for x in s['w']:
                    c = clean(x).lower()
                    if c != w and c in EASY and c not in BLOCK and c not in syn and ' ' not in c:
                        syn.append(c)
                if False:   # 3341: similar-to adjectives are too loose for young learners (brave → desperate)
                    for sym, off, pos, st in s['ptr']:
                        if sym == '&':
                            t2 = SYN.get(key(pos, off))
                            if t2 and not usage_bad(t2):
                                for x in t2['w']:
                                    c = clean(x).lower()
                                    if c != w and c in EASY and c not in BLOCK and c not in syn and ' ' not in c:
                                        syn.append(c)
            # antonyms: word-specific pointers of this word in the synset
            wi = [i for i, x in enumerate(s['w']) if clean(x).lower() == w]
            for sym, off, pos, st in s['ptr']:
                if sym != '!':
                    continue
                src, tgt = int(st[:2], 16), int(st[2:], 16)
                if src and wi and src - 1 not in wi:
                    continue
                t2 = SYN.get(key(pos, off))
                if not t2:
                    continue
                cands = [t2['w'][tgt - 1]] if tgt else t2['w']
                for x in cands:
                    c = clean(x).lower()
                    if c != w and c in ALLW and c not in BLOCK and c not in ant and ' ' not in c:
                        ant.append(c)
            # adjectives in a cluster: the head's antonym
            if s['ss'] == 's' and not ant and rank == 0:
                for sym, off, pos, st in s['ptr']:
                    if sym == '&':
                        h = SYN.get(key(pos, off))
                        if h:
                            for sym2, off2, pos2, st2 in h['ptr']:
                                if sym2 == '!':
                                    t3 = SYN.get(key(pos2, off2))
                                    if t3:
                                        c = clean(t3['w'][0]).lower()
                                        if c != w and c in ALLW and c not in BLOCK and c not in ant:
                                            ant.append(c)
    senses = [x[:3] for x in senses]   # WordNet's own order (most common meaning first)
    if not senses:
        continue
    if w in KIDS:
        syn, ant = KIDS[w]
    e = {'s': senses}
    if syn:
        e['y'] = syn[:8]
    if ant:
        e['a'] = ant[:6]
    if w in OX:
        e['o'] = 1
    k = w[:2] if len(w) >= 2 else (w + '_')[:2]
    out[k][w] = e
    count += 1

os.makedirs(OUT, exist_ok=True)
for f in glob.glob(OUT + '/*.json'):
    os.remove(f)
total = 0
for k, d in out.items():
    s = json.dumps(d, ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(OUT, k + '.json'), 'w').write(s)
    total += len(s)
print(count, 'words,', len(out), 'files,', round(total / 1e6, 2), 'MB')
