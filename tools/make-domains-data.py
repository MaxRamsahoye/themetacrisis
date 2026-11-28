#!/usr/bin/env python3
"""Extract the problem complex's domains from The Civilisational Map
(civilisationtheory's index.html) into assets/domains-data.js, for the
Domains view of the Problem Complex diagram: each of the six domains as the
Map's own tree of entries beneath it, each entry with its definition (its
first paragraph).

Usage: python3 tools/make-domains-data.py path/to/civilisationtheory/index.html
"""
import json
import re
import sys

src = open(sys.argv[1], encoding='utf-8').read()
CT = 'https://maxramsahoye.github.io/civilisationtheory/'

block = re.search(r"\{ head: 'Problem Complex', entry: 'problem-complex'.*?items: \[(.*?)\n      \] \}", src, re.S).group(1)


def parse(text):
    # the Map's tree as written: 'id', or ['id', [children], { options }]
    tokens = re.findall(r"'[^']*'|\[|\]|\{[^{}]*\}", text)
    pos = 0

    def item():
        nonlocal pos
        t = tokens[pos]
        if t.startswith("'"):
            pos += 1
            return {'id': t[1:-1], 'children': []}
        assert t == '['
        pos += 1
        node = {'id': tokens[pos][1:-1], 'children': []}
        pos += 1
        if tokens[pos] == '[':
            pos += 1
            while tokens[pos] != ']':
                node['children'].append(item())
            pos += 1
        while tokens[pos] != ']':
            pos += 1          # (options, such as { dropdown: true })
        pos += 1
        return node

    out = []
    while pos < len(tokens):
        out.append(item())
    return out


def entry(i):
    e = re.search(r"\{\s*id: '%s',(.*?)\n    \}" % re.escape(i), src, re.S)
    if not e:
        return {'title': i.replace('-', ' ').title(), 'desc': ''}
    body = e.group(1)
    title = re.search(r"title: '((?:[^'\\]|\\.)*)'", body).group(1).replace("\\'", "'")
    h = re.search(r"html: ((?:'(?:[^'\\]|\\.)*'\s*\+?\s*)+)", body, re.S)
    html = ''.join(re.findall(r"'((?:[^'\\]|\\.)*)'", h.group(1))).replace("\\'", "'") if h else ''
    p = re.search(r'<p>(.*?)</p>', html, re.S)
    first = p.group(1) if p else ''
    first = re.sub(r'<a href="#([^"]+)">', lambda x: '<a href="%s#%s" target="_blank" rel="noopener">' % (CT, x.group(1)), first)
    return {'title': title, 'desc': first}


def fill(node):
    node.update(entry(node['id']))
    for c in node['children']:
        fill(c)
    return node


domains = [fill(n) for n in parse(block)]
js = ('// The problem complex\'s domains, as trees, from The Civilisational Map '
      '(tools/make-domains-data.py).\nvar ctDomains = ' + json.dumps(domains, ensure_ascii=False, indent=1) + ';\n')
open('assets/domains-data.js', 'w', encoding='utf-8').write(js)


def count(n):
    return 1 + sum(count(c) for c in n['children'])


print('Wrote assets/domains-data.js:', ', '.join('%s (%d)' % (d['title'], count(d) - 1) for d in domains))
missing = []
def walk(n):
    if not n['desc']: missing.append(n['id'])
    for c in n['children']: walk(c)
for d in domains: walk(d)
print('without a definition:', missing or 'none')
