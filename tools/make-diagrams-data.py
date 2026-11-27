#!/usr/bin/env python3
"""Extract the diagrams' data from themetacrisismap's index.html into
assets/diagrams-data.js: the problem complex's interactions, the attractor
states (trajectories, matrix, interconnections) and the generative dynamics'
concepts. Spelling is brought into line with the article (British -ise,
'autopoietic').

Usage: python3 tools/make-diagrams-data.py path/to/themetacrisismap/index.html
"""
import html
import json
import re
import sys

src = open(sys.argv[1], encoding='utf-8').read()

def literal(name, opener):
    a = src.index('const %s = %s' % (name, opener))
    close = '\n}' if opener == '{' else '\n]'
    b = src.index(close, a) + 2
    return src[a + len('const '):b]

blocks = [literal('hexInteractions', '{'), literal('attractorData', '{'),
          literal('attrInterconnections', '{'), literal('attrMatrixData', '{'),
          literal('genConcepts', '['), literal('genChainLanes', '['), literal('genChainEdges', '['),
          literal('genInterconnections', '{'), literal('genCategoryGroups', '['),
          literal('genConditionsDiagrams', '{')]
out = ';\n'.join('var ' + b for b in blocks) + ';\n'


def vertical(div_id):
    # the tiers of one of the map's verticals, written as static HTML: a side
    # label, then a row of nodes (title and description), top tier first
    a = src.index('<div id="%s"' % div_id)
    b = src.index('<div id="gen-', a + 10)
    part = src[a:b]
    tiers = []
    for chunk in part.split('<div class="gen-side-cell')[1:]:
        label = chunk[chunk.index('>') + 1:chunk.index('</div>')]
        label = html.unescape(re.sub(r'<[^>]+>', '', re.sub(r'<br\s*/?>', ' ', label)))
        boxes = [{'title': html.unescape(re.sub(r'<[^>]+>', '', t)).strip(), 'desc': d.strip()} for t, d in
                 re.findall(r'class="gen-node-title">(.*?)</div>\s*<p class="gen-desc">(.*?)</p>', chunk, re.S)]
        if boxes:
            tiers.append({'label': re.sub(r'\s+', ' ', label).strip(), 'boxes': boxes})
    return tiers


verticals = {'mpt': vertical('gen-mpt'), 'nmo': vertical('gen-nmo')}
out += 'var genVerticals = ' + json.dumps(verticals, ensure_ascii=False, indent=1) + ';\n'

KEEP = {'size', 'sizes', 'sized', 'seize', 'seized', 'prize', 'prizes', 'capsize'}
def brit(m):
    w = m.group(0)
    if w.lower() in KEEP:
        return w
    return re.sub(r'iz(?=(e|es|ed|ing|ation|ations|er|ers)\b)', 'is', w)
out = re.sub(r'\b[A-Za-z]+iz(e|es|ed|ing|ation|ations|er|ers)\b', brit, out)
for a, b in [('Autopoetic', 'Autopoietic'), ('autopoetic', 'autopoietic'), ('behavior', 'behaviour'),
             ('favor', 'favour'), ('modeling', 'modelling'), ('Modeling', 'Modelling'), ('center', 'centre'),
             ('labor', 'labour'), ('analyz', 'analys')]:
    out = out.replace(a, b)

head = '// The diagrams\' data, drawn from themetacrisismap (tools/make-diagrams-data.py).\n'
open('assets/diagrams-data.js', 'w', encoding='utf-8').write(head + out)
print('Wrote assets/diagrams-data.js', len(out))
