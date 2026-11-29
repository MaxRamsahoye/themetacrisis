#!/usr/bin/env python3
"""Write the Decomposed pages: decomposed/ (every generator of the generative
dynamics as a card, in its category, after the Genealogy pages) and a page
for each generator, its decomposition through the Complex Emergence Model
drawn by assets/diagrams.js (generativeDecomposed) from
assets/decomposed-data.js and assets/decomposed-extra-data.js.

They share the head of the diagrams pages (tools/make-diagram-pages.py),
with the Genealogy pages' band at the top (assets/genealogy.css).

Usage (from the repository root): python3 tools/make-decomposed-pages.py
"""
import html
import json
import os
import re

SITE = 'https://maxramsahoye.github.io/themetacrisis/'

src = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", src, re.S).group(1)
HEAD = re.sub(r'(<link href="\{b\}assets/diagrams\.css\?v=[^"]*" rel="stylesheet">)',
              r'\1\n  <link href="{b}assets/genealogy.css?v=gen5" rel="stylesheet">', HEAD)
HEAD = HEAD.replace('<body class="no-band diagram-page" data-show="overview-main">', '<body class="genealogy-page decomposed-page">')
HEAD = re.sub(r'\s*<!-- \?embed:.*?</script>', '', HEAD, flags=re.S)

FOOT = '''  </main>
  <button class="scroll-top-btn" type="button" aria-label="Scroll to top">
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round">
      <polygon points="14,9.078 20.328,18.922 14,15.969 7.672,18.922"/>
    </svg>
  </button>
  <script>
    (function () {{
      var up = document.querySelector('.scroll-top-btn');
      function show() {{ up.classList.toggle('visible', window.scrollY > 600); }}
      window.addEventListener('scroll', show, {{ passive: true }});
      show();
    }})();
  </script>
  <a class="site-title" href="{b}">The<br>Metacrisis</a>
{scripts}  <script src="{b}assets/site.js?v=dg3" data-base="{b}"></script>
  <script src="{b}assets/tools.js?v=nav6" data-hide-until=".genealogy-top"></script>
</body>
</html>
'''

DIAGRAM_SCRIPTS = ('  <script src="{b}assets/categories-data.js?v=cat3"></script>\n'
                   '  <script src="{b}assets/decomposed-data.js?v=dc1"></script>\n'
                   '  <script src="{b}assets/decomposed-extra-data.js?v=dx1"></script>\n'
                   '  <script src="{b}assets/diagrams.js?v=dg42"></script>\n')

CEM = 'https://maxramsahoye.github.io/complexemergencemodel.systems/'


def load(path, name):
    text = open(path, encoding='utf-8').read()
    return json.loads(re.search(r'var ' + name + r' = (\[.*?\]);\s*$', text, re.S | re.M).group(1))


categories = load('assets/categories-data.js', 'ctCategories')
from_cem = dict(re.findall(r"'([a-z-]+)': '([a-z-]+)'",
                           re.search(r'var gdDecomposedFromCem = \{(.*?)\};', open('assets/decomposed-extra-data.js', encoding='utf-8').read(), re.S).group(1)))


def first_sentence(desc):
    text = html.unescape(re.sub(r'<[^>]+>', '', desc))
    m = re.match(r'(.+?[.!?])(\s|$)', text)
    return html.escape(m.group(1) if m else text, quote=False)


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)


INTRO = ('Each generator of the <a class="plain-link" href="../#generative-dynamics">generative dynamics</a> decomposed through '
         '<a class="plain-link" href="' + CEM + '" target="_blank" rel="noopener"><em>The Complex Emergence Model</em></a>: '
         'a system dynamic of the metastructure, co-produced at every scale of agency and in every civilisational structure.')

# the generators, in order, for each page's neighbours
order = [(c['label'], it) for c in categories for it in c['items']]

# the metapage
b = '../'
groups = ''
for n, c in enumerate(categories):
    cards = ''.join(
        '        <li><a class="essay-card%s" href="%s/">\n          <p class="card-kicker">%s</p>\n'
        '          <h2 class="card-title">%s</h2>\n          <p class="card-desc">%s</p>\n        </a></li>\n'
        % (' essay-card-sub' if it.get('parent') else '', it['id'],
           'From the Complex Emergence Model' if it['id'] in from_cem else c['label'],
           it['title'], first_sentence(it['desc'])) for it in c['items'])
    groups += ('    <section class="essay-list decomposed-group" aria-labelledby="cat-%d">\n'
               '      <h2 class="decomposed-cat" id="cat-%d"><span>%02d</span>%s</h2>\n'
               '      <ol class="essay-grid essay-grid-3">\n%s      </ol>\n    </section>\n' % (n, n, n + 1, c['label'], cards))
write('decomposed/index.html',
      HEAD.format(b=b, title='Decomposed — The Metacrisis', site=SITE, url=SITE + 'decomposed/',
                  desc='Each generator of the generative dynamics decomposed through the Complex Emergence Model.',
                  back='../', back_label='Back to the article') +
      '    <div class="genealogy-top wide-top on-band">\n'
      '    <h1 class="page-title"><a class="heading-link title-top" href="#">Decomposed</a></h1>\n'
      '    <p class="page-intro">' + INTRO + '</p>\n'
      '    </div>\n\n' + groups + FOOT.format(b=b, scripts=''))
print('Wrote decomposed/index.html')

# a page for each generator
b = '../../'
for i, (cat, it) in enumerate(order):
    prev_ = order[i - 1][1] if i else None
    next_ = order[i + 1][1] if i + 1 < len(order) else None
    nav = '    <nav class="decomposed-nav" aria-label="Generators">\n'
    nav += ('      <a class="decomposed-prev" href="../%s/"><span>Previous</span>%s</a>\n' % (prev_['id'], prev_['title'])) if prev_ else '      <span></span>\n'
    nav += ('      <a class="decomposed-next" href="../%s/"><span>Next</span>%s</a>\n' % (next_['id'], next_['title'])) if next_ else '      <span></span>\n'
    nav += '    </nav>\n'
    desc = re.sub(r'<[^>]+>|&[a-z]+;', '', first_sentence(it['desc']))
    write('decomposed/%s/index.html' % it['id'],
          HEAD.format(b=b, title='%s — Decomposed — The Metacrisis' % html.unescape(re.sub(r'<[^>]+>', '', it['title'])), site=SITE,
                      url=SITE + 'decomposed/%s/' % it['id'], desc=desc, back='../', back_label='Back to Decomposed') +
          '    <div class="genealogy-top on-band">\n'
          '    <p class="genealogy-kicker"><a href="../">Decomposed</a> &middot; %s</p>\n' % cat +
          '    <h1 class="page-title"><a class="heading-link title-top" href="#">%s</a></h1>\n' % it['title'] +
          '    </div>\n\n'
          '    <section class="dg-view" id="view-decomposed" data-gen="%s" aria-label="%s decomposed">\n' % (it['id'], html.escape(re.sub(r'<[^>]+>', '', it['title']))) +
          '      <p class="dg-hint">Select any combination of scales of agency and structures, or the generator for all of them.</p>\n'
          '      <figure class="dg-figure dg-wide"></figure>\n'
          '      <div class="dg-panel" aria-live="polite"></div>\n'
          '    </section>\n' + nav + FOOT.format(b=b, scripts=DIAGRAM_SCRIPTS.format(b=b)))
print('Wrote %d generator pages' % len(order))
