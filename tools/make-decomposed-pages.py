#!/usr/bin/env python3
"""Write the Decomposed page, decomposed/: every generator of the generative
dynamics decomposed through the Complex Emergence Model, one at a time,
chosen by category and generator, drawn by assets/diagrams.js
(generativeDecomposed) from assets/decomposed-data.js and
assets/decomposed-extra-data.js.

They share the head of the diagrams pages (tools/make-diagram-pages.py),
with the Genealogy pages' band at the top (assets/genealogy.css).

Usage (from the repository root): python3 tools/make-decomposed-pages.py
"""
import os
import re

SITE = 'https://maxramsahoye.github.io/themetacrisis/'

src = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", src, re.S).group(1)
HEAD = re.sub(r'(<link href="\{b\}assets/diagrams\.css\?v=[^"]*" rel="stylesheet">)',
              r'\1\n  <link href="{b}assets/genealogy.css?v=gen6" rel="stylesheet">', HEAD)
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
                   '  <script src="{b}assets/diagrams.js?v=dg43"></script>\n')

CEM = 'https://maxramsahoye.github.io/complexemergencemodel.systems/'


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)


INTRO = ('Each generator of the <a class="plain-link" href="../#generative-dynamics">generative dynamics</a> decomposed through '
         '<a class="plain-link" href="' + CEM + '" target="_blank" rel="noopener"><em>The Complex Emergence Model</em></a>: '
         'a system dynamic of the metastructure, co-produced at every scale of agency and in every civilisational structure &ndash; '
         'and so irreducible to any one of them.')

b = '../'
write('decomposed/index.html',
      HEAD.format(b=b, title='Decomposed \u2014 The Metacrisis', site=SITE, url=SITE + 'decomposed/',
                  desc='Each generator of the generative dynamics decomposed through the Complex Emergence Model.',
                  back='../', back_label='Back to the article') +
      '    <div class="genealogy-top wide-top on-band">\n'
      '    <h1 class="page-title"><a class="heading-link title-top" href="#">Decomposed</a></h1>\n'
      '    <p class="page-intro">' + INTRO + '</p>\n'
      '    </div>\n\n'
      '    <section class="dg-view" id="view-decomposed" aria-label="Generative Dynamics: Decomposed">\n'
      '      <div class="dg-subtabs" role="group" aria-label="Categories"></div>\n'
      '      <p class="dg-hint">Choose a category, then a generator; select any combination of scales of agency and structures, or the generator for all of them.</p>\n'
      '      <figure class="dg-figure dg-wide"></figure>\n'
      '      <div class="dg-panel" aria-live="polite"></div>\n'
      '    </section>\n' + FOOT.format(b=b, scripts=DIAGRAM_SCRIPTS.format(b=b)))
print('Wrote decomposed/index.html')
