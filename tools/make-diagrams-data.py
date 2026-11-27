#!/usr/bin/env python3
"""Extract the diagrams' data from themetacrisismap's index.html into
assets/diagrams-data.js: the problem complex's interactions, the attractor
states (trajectories, matrix, interconnections) and the generative dynamics'
concepts. Spelling is brought into line with the article (British -ise,
'autopoietic').

Usage: python3 tools/make-diagrams-data.py path/to/themetacrisismap/index.html
"""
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
          literal('genInterconnections', '{'), literal('genCategoryGroups', '[')]
out = ';\n'.join('var ' + b for b in blocks) + ';\n'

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
