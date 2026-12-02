#!/usr/bin/env python3
"""Write the Dynamics page, dynamics/: the generative dynamics' two bridges -
Generative Dynamics → Problem Complex, and → Attractor States - as views of
one page, after the Diagrams page (tools/make-diagram-pages.py): a title and
description that change with the view, a menu of the views in the left
margin (or a row above, where there is no room), and an address for each
(#problem-complex, #attractor-states). Drawn by assets/diagrams.js
(generativeProblems, generativeAttractors; the views, DYN_VIEWS) from
assets/categories-data.js and assets/bridges-data.js.

Usage (from the repository root): python3 tools/make-dynamics-pages.py
"""
import os
import re

SITE = 'https://maxramsahoye.github.io/themetacrisis/'

src = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", src, re.S).group(1)
HEAD = HEAD.replace('<body class="no-band diagram-page" data-show="overview-main">',
                    '<body class="no-band diagram-page dynamics-page" data-show="dynamics-pc">')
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
  <script src="{b}assets/categories-data.js?v=cat3"></script>
  <script src="{b}assets/bridges-data.js?v=br6"></script>
  <script src="{b}assets/diagrams.js?v=dg77"></script>
  <script src="{b}assets/site.js?v=dg3" data-base="{b}"></script>
  <script src="{b}assets/tools.js?v=nav11" data-hide-until=".diagram-top"></script>
</body>
</html>
'''

# key, label in the menu, section, hint
VIEWS = [
    ('dynamics-pc', '&rarr; Problem Complex', 'view-gd-pc',
     'One card in each column: a category for all its generators; a generator; a domain for every generator leading to it; or a line.'),
    ('dynamics-as', '&rarr; Attractor States', 'view-gd-as',
     'One card in each column: a category for all its generators; a generator; an attractor for every generator leading to it; or a line.'),
]

b = '../'
tabs = ('      <div class="tab-group" role="tablist" aria-label="Dynamics">\n' +
        ''.join('        <button type="button" role="tab" aria-selected="%s" data-show="%s">%s</button>\n'
                % ('true' if i == 0 else 'false', key, label) for i, (key, label, sec, hint) in enumerate(VIEWS)) +
        '      </div>\n')
sections = ''.join(
    '    <section class="dg-view" id="%s" aria-label="%s"%s>\n' % (sec, re.sub(r'&rarr; ', '', label), '' if i == 0 else ' hidden') +
    '      <p class="dg-hint">%s</p>\n' % hint +
    '      <figure class="dg-figure dg-wide"></figure>\n'
    '      <div class="dg-panel" aria-live="polite"></div>\n    </section>\n\n'
    for i, (key, label, sec, hint) in enumerate(VIEWS))

page = (HEAD.format(b=b, title='Dynamics — The Metacrisis', site=SITE, url=SITE + 'dynamics/',
                    desc='How the generative dynamics produce the problem complex and drive towards the attractor states.',
                    back='../', back_label='Back to the article') +
        '    <div class="diagram-top wide-top">\n'
        '    <div class="diagram-head">\n'
        '    <h1 class="page-title"><a class="heading-link title-top" href="#">Generative Dynamics &rarr; Problem Complex</a></h1>\n'
        '    <p class="diagram-desc"></p>\n'
        '    </div>\n'
        '    <div class="view-tabs" aria-label="Dynamics">\n' + tabs + '    </div>\n'
        '    </div>\n\n' + sections + FOOT.format(b=b))
os.makedirs('dynamics', exist_ok=True)
open('dynamics/index.html', 'w', encoding='utf-8').write(page)
print('Wrote dynamics/index.html')
