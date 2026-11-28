#!/usr/bin/env python3
"""Extract the generative dynamics' categories from The Civilisational Map
(civilisationtheory's index.html) into assets/categories-data.js, for the
Categories view of the Generative Dynamics diagram: its six categories, in
the Map's own order, each with its generators (and their sub-entries), and
each generator's definition (its entry's first paragraph). The article's
Categorisation is drawn from the same entries.

Usage: python3 tools/make-categories-data.py path/to/civilisationtheory/index.html
"""
import json
import re
import sys

src = open(sys.argv[1], encoding='utf-8').read()
CT = 'https://maxramsahoye.github.io/civilisationtheory/'

# the Map's own tree of the generative dynamics
m = re.search(r"\{ head: 'Generative Dynamics', entry: 'generative-dynamics'.*?items: \[(.*?)\n      \] \}", src, re.S)
tree = m.group(1)


def entry(i):
    e = re.search(r"\{\s*id: '%s',(.*?)\n    \}" % re.escape(i), src, re.S)
    body = e.group(1)
    title = re.search(r"title: '((?:[^'\\]|\\.)*)'", body).group(1).replace("\\'", "'")
    h = re.search(r"html: ((?:'(?:[^'\\]|\\.)*'\s*\+?\s*)+)", body, re.S)
    html = ''.join(re.findall(r"'((?:[^'\\]|\\.)*)'", h.group(1))).replace("\\'", "'")
    first = re.search(r'<p>(.*?)</p>', html, re.S).group(1)
    first = re.sub(r'<a href="#([^"]+)">', lambda x: '<a href="%s#%s" target="_blank" rel="noopener">' % (CT, x.group(1)), first)
    return {'id': i, 'title': title, 'desc': first}


cats = []
for head, items in re.findall(r"\{ head: '([^']+)', dropdown: true, items: \[(.*?)\] \}\s*,?\s*(?=\{|$)", tree, re.S):
    out = []
    # each item: 'id', or ['id', ['child', ...]]
    for tok in re.finditer(r"\[\s*'([^']+)',\s*\[([^\]]*)\]\s*\]|'([^']+)'", items):
        if tok.group(1):
            out.append(dict(entry(tok.group(1))))
            for k in re.findall(r"'([^']+)'", tok.group(2)):
                c = entry(k)
                c['parent'] = tok.group(1)
                out.append(c)
        else:
            out.append(entry(tok.group(3)))
    cats.append({'label': head, 'items': out})

# (as the article has them: Arms Race and Tragedy of the Commons beneath the
# Multipolar Trap, without the entry that joins the two)
for c in cats:
    ids = [it['id'] for it in c['items']]
    if 'multipolar-trap' not in ids:
        continue
    items = [it for it in c['items'] if it['id'] != 'arms-races-and-tragedies-of-the-commons']
    kids = [it for it in items if it['id'] in ('arms-race', 'tragedy-of-the-commons')]
    items = [it for it in items if it not in kids]
    for k in kids:
        k['parent'] = 'multipolar-trap'
    at = [it['id'] for it in items].index('multipolar-trap') + 1
    c['items'] = items[:at] + kids + items[at:]

# (and as the article has it: Moloch among the mytho-poetic, after the wisdom
# gaps, named as the god of evolutionary game-theory)
for c in cats:
    if c['label'] == 'Mytho-Poetic' and 'moloch' not in [it['id'] for it in c['items']]:
        m = entry('moloch')
        m['title'] = 'Moloch: God of Evolutionary Game-Theory'
        c['items'].append(m)

js = ('// The generative dynamics\' categories, from The Civilisational Map '
      '(tools/make-categories-data.py).\nvar ctCategories = ' + json.dumps(cats, ensure_ascii=False, indent=1) + ';\n')
open('assets/categories-data.js', 'w', encoding='utf-8').write(js)
print('Wrote assets/categories-data.js:', ', '.join('%s (%d)' % (c['label'], len(c['items'])) for c in cats))
