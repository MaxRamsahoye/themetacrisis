#!/usr/bin/env python3
"""Read the generative dynamics decomposed through the Complex Emergence
Model (complexemergencemodel.systems's index.html, the section 'Applied
Metatheory: Deconfusing Schmachtenberger's Generative Dynamics') into
assets/decomposed-data.js, for the diagram Generative Dynamics: Decomposed:
each dynamic, the quotation that opens it, its definition, and what it is at
each scale of agency and in each civilisational structure.

Usage (from the repository root):
  python3 tools/make-decomposed-data.py path/to/complexemergencemodel.systems/index.html
"""
import json
import re
import sys

src = open(sys.argv[1], encoding='utf-8').read()
CEM = 'https://maxramsahoye.github.io/complexemergencemodel.systems/'

out = []
for m in re.finditer(r'<div class="gd-panel" id="gd-([^"]+)"[^>]*>(.*?)\n\s*</div>\n', src, re.S):
    key, body = m.group(1), m.group(2)
    quote = re.search(r'<blockquote[^>]*><p>(.*?)</p><p class="quote-source">(.*?)</p>', body, re.S)
    h3 = re.search(r'<h3 id="([^"]+)">(.*?)</h3>\s*<p>(.*?)</p>', body, re.S)
    parts = [{'structure': s, 'name': n, 'text': t.strip()}
             for s, n, t in re.findall(r'<h4>([^<]+)<span>([^<]+)</span></h4><p>(.*?)</p>', body, re.S)]
    out.append({
        'id': key,
        'anchor': h3.group(1),
        'title': h3.group(2),
        'desc': h3.group(3).strip(),
        'quote': quote.group(1).strip() if quote else '',
        'source': re.sub(r'^&ndash;\s*', '', quote.group(2).strip()) if quote else '',
        'parts': parts,
    })

assert out and all(len(d['parts']) == 7 for d in out), [len(d['parts']) for d in out]
with open('assets/decomposed-data.js', 'w', encoding='utf-8') as f:
    f.write('// The generative dynamics decomposed through the Complex Emergence Model,\n'
            '// from complexemergencemodel.systems (tools/make-decomposed-data.py).\n')
    f.write('var cemSource = ' + json.dumps(CEM) + ';\n')
    f.write('var gdDecomposed = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
print('Wrote assets/decomposed-data.js: %s' % ', '.join('%s (%d)' % (d['title'], len(d['parts'])) for d in out))
