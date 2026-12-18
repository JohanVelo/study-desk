"""Builds lamp/bib/wj.json: where the words of Jesus are in Lamp's KJV and WEB text.
Sources (public domain): github.com/seven1m/open-bibles eng-kjv.osis.xml (q who="Jesus")
and eng-web.usfx.xml (<wj>). Each verse maps to [[start,end],...] character ranges in the
verse text exactly as Lamp shows it (WEB: the verse's pieces joined with one space).
Letters are lined up with difflib (edition differences such as Cesar/Caesar); verses under 90% alike are left out.
Usage: python3 build_wj.py <dir with the two xml files> <repo lamp dir>"""
import re, json, sys, html
SRC, LAMP = sys.argv[1], sys.argv[2]
OSIS = {'Matt':'MAT','Mark':'MRK','Luke':'LUK','John':'JHN','Acts':'ACT','1Cor':'1CO','2Cor':'2CO','Rev':'REV'}
def osis_kjv():
    s = open(f'{SRC}/eng-kjv.osis.xml', encoding='utf-8').read()
    out = {}; cur = None; who = {}; open_j = set()
    for m in re.finditer(r'<(/?)(\w+)([^>]*?)(/?)>|([^<]+)', s):
        if m.group(5) is not None:
            if cur: out.setdefault(cur, []).append((html.unescape(m.group(5)), bool(open_j)))
            continue
        close, tag, attrs = m.group(1), m.group(2), m.group(3)
        a = dict(re.findall(r'(\w+)="([^"]*)"', attrs))
        if tag == 'verse':
            if 'sID' in a:
                b, c, v = a['osisID'].split('.'); cur = (OSIS[b], int(c), int(v)) if b in OSIS else None
            elif 'eID' in a: cur = None
        elif tag == 'q':
            if 'sID' in a:
                who[a['sID']] = a.get('who')
                if a.get('who') == 'Jesus': open_j.add(a['sID'])
            elif 'eID' in a: open_j.discard(a['eID'])
        elif tag in ('title', 'note') and not close and not m.group(4):
            pass
    return out
def usfx_web():
    s = open(f'{SRC}/eng-web.usfx.xml', encoding='utf-8').read()
    out = {}; book = None; ch = 0; cur = None; wj = 0; skip = 0
    for m in re.finditer(r'<(/?)(\w+)([^>]*?)(/?)>|([^<]+)', s):
        if m.group(5) is not None:
            if cur and not skip: out.setdefault(cur, []).append((html.unescape(m.group(5)), wj > 0))
            continue
        close, tag, attrs, selfc = m.group(1), m.group(2), m.group(3), m.group(4)
        a = dict(re.findall(r'(\w+)="([^"]*)"', attrs))
        if tag == 'book' and not close: book = a.get('id'); cur = None
        elif tag == 'c' and not close: ch = int(a['id']); cur = None
        elif tag == 'v' and not close: cur = (book, ch, int(re.match(r'\d+', a['id']).group()))
        elif tag == 've': cur = None
        elif tag in ('f', 'x', 'h', 'toc', 'id', 'd', 's', 'ms', 'rem', 'cl'):
            if selfc: continue
            skip += -1 if close else 1
        elif tag == 'wj':
            if selfc: continue
            wj += -1 if close else 1
    return out
def align(segs, lamp):
    """letters of segs (red flags) onto lamp text; ranges in lamp offsets or None.
    Small edition differences (Cesar/Caesar, a missing apostrophe) are bridged with difflib;
    a verse whose letters agree less than 90% is left out."""
    import difflib
    src = [(ch, red) for t, red in segs for ch in t if not ch.isspace()]
    pos = [i for i, ch in enumerate(lamp) if not ch.isspace()]
    a = ''.join(c for c, _ in src); b = ''.join(lamp[p] for p in pos)
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    if sm.ratio() < 0.9: return None
    flag = [None] * len(pos)
    for i, j, n in sm.get_matching_blocks():
        for k in range(n): flag[j + k] = src[i + k][1]
    for k in range(len(flag)):  # letters only in Lamp's text: red only when both neighbours are red
        if flag[k] is None:
            l = next((flag[x] for x in range(k - 1, -1, -1) if flag[x] is not None), False)
            r = next((flag[x] for x in range(k + 1, len(flag)) if flag[x] is not None), False)
            flag[k] = l and r
    rng = []
    for p, red in zip(pos, flag):
        if not red: continue
        if rng and all(lamp[k].isspace() for k in range(rng[-1][1], p)): rng[-1][1] = p + 1
        else: rng.append([p, p + 1])
    return rng
res = {'KJV': {}, 'WEB': {}}; miss = {'KJV': [], 'WEB': []}
kjv = osis_kjv(); books = {}
web = usfx_web()
# The KJV file opens some quotes on the narration (Luke 7:1-9, Matthew 24:1-2), so a KJV verse is kept only
# when the WEB marks a similar share of the same verse as Jesus speaking (within 25 points).
def share(segs):
    n = sum(len(t.strip()) for t, _ in segs); r = sum(len(t.strip()) for t, red in segs if red)
    return r / n if n else 0
WSH = {k: share(v) for k, v in web.items()}
def first_red(segs):
    for t, red in segs:
        for ch in t:
            if ch.isalpha(): return red
    return False
WFR = {k: first_red(v) for k, v in web.items()}
SAID = re.compile(r'^[^“”]*?\b(said|saith|answered|answering said|[Ss]aying)( unto [a-z ]+?)?, ')
drop = []; trim = []
for (b, c, v), segs in kjv.items():
    if not any(r for _, r in segs): continue
    if b not in books: books[b] = json.load(open(f'{LAMP}/bib/KJV/{b}.json', encoding='utf-8'))
    t = books[b][c-1][v-1] if c <= len(books[b]) and v <= len(books[b][c-1]) else None
    r = align(segs, t) if t else None
    if r and abs(share(segs) - WSH.get((b, c, v), 0)) > 0.25: drop.append(f'{b}.{c}.{v}'); continue
    if r and r[0][0] == 0 and not WFR.get((b, c, v), True):
        m = SAID.match(t)   # "And Jesus said unto them, See ye not..." : the WEB starts with narration here
        if not m or m.end() >= r[0][1]: drop.append(f'{b}.{c}.{v}'); continue
        r[0][0] = m.end(); trim.append(f'{b}.{c}.{v}')
    if r: res['KJV'][f'{b}.{c}.{v}'] = r
    else: miss['KJV'].append(f'{b}.{c}.{v}')
WEBJ = json.load(open(f'{LAMP}/bible.json', encoding='utf-8'))
for (b, c, v), segs in web.items():
    if not any(r for _, r in segs): continue
    blocks = WEBJ.get(b, {}).get(str(c))
    if not blocks: continue
    parts = []; cur = 0
    for blk in blocks:
        if blk[0] == 'h': continue
        for vv, t in blk[1:]:
            if vv: cur = vv
            if cur == v: parts.append(t)
    lamp = ' '.join(parts)
    r = align(segs, lamp) if parts else None
    if r: res['WEB'][f'{b}.{c}.{v}'] = r
    else: miss['WEB'].append(f'{b}.{c}.{v}')
json.dump(res, open(f'{LAMP}/bib/wj.json', 'w', encoding='utf-8'), separators=(',', ':'))
print('KJV left plain (WEB disagrees):', len(drop), drop[:40]); print('KJV narration trimmed:', trim); print({k: len(v) for k, v in res.items()}, {k: (len(v), v[:12]) for k, v in miss.items()})
