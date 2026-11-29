#!/usr/bin/env python3
"""Write the Dynamics pages: dynamics/ (a card for each, after the Genealogy
pages) and a page for each of the generative dynamics' two bridges -
Generative Dynamics → Problem Complex, and → Attractor States - drawn by
assets/diagrams.js (generativeProblems, generativeAttractors) from
assets/categories-data.js and assets/bridges-data.js.

They share the head of the diagrams pages (tools/make-diagram-pages.py),
with the Genealogy pages' band at the top (assets/genealogy.css).

Usage (from the repository root): python3 tools/make-dynamics-pages.py
"""
import os
import re

SITE = 'https://maxramsahoye.github.io/themetacrisis/'

src = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", src, re.S).group(1)
HEAD = re.sub(r'(<link href="\{b\}assets/diagrams\.css\?v=[^"]*" rel="stylesheet">)',
              r'\1\n  <link href="{b}assets/genealogy.css?v=gen6" rel="stylesheet">', HEAD)
HEAD = HEAD.replace('<body class="no-band diagram-page" data-show="overview-main">', '<body class="genealogy-page dynamics-page">')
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

SCRIPTS = ('  <script src="{b}assets/categories-data.js?v=cat3"></script>\n'
           '  <script src="{b}assets/bridges-data.js?v=br3"></script>\n'
           '  <script src="{b}assets/diagrams.js?v=dg43"></script>\n')

# key, view, kicker, title, intro (on its page), card description, hint
PAGES = [
    ('problem-complex', 'view-gd-pc', 'Dynamics 1', 'Generative Dynamics &rarr; Problem Complex',
     'How the <a class="plain-link" href="../../#generative-dynamics">generative dynamics</a> (re)produce the '
     '<a class="plain-link" href="../../#problem-complex">problem complex</a>: each category of generators, and each generator, '
     'linked to the crises it gives rise to across the six domains.',
     'How each category of generators, and each generator, gives rise to crises across the six domains of the problem complex.',
     'Select any combination of categories, generators, domains and lines; select one again to remove it.'),
    ('attractor-states', 'view-gd-as', 'Dynamics 2', 'Generative Dynamics &rarr; Attractor States',
     'How the <a class="plain-link" href="../../#generative-dynamics">generative dynamics</a> vector towards the '
     '<a class="plain-link" href="../../#attractor-states">attractor states</a>: decentralised destruction by default, '
     'centralised control as a counter-reaction and, dashed, the third attractor, reached only by inverting them.',
     'Where the generators lead: decentralised destruction by default, centralised control as a counter-reaction, and the third attractor, reached only by inverting them.',
     'Select any combination of categories, generators, attractors and lines; select one again to remove it.'),
]


def plain(s):
    return re.sub(r'<[^>]+>', '', s).replace('&rarr;', '→')


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)
    print('Wrote', path)


# the metapage
b = '../'
cards = ''.join(
    '        <li><a class="essay-card" href="%s/">\n          <p class="card-kicker">%s</p>\n'
    '          <h2 class="card-title">%s</h2>\n          <p class="card-desc">%s</p>\n        </a></li>\n'
    % (key, kicker, title, card) for key, view, kicker, title, intro, card, hint in PAGES)
write('dynamics/index.html',
      HEAD.format(b=b, title='Dynamics — The Metacrisis', site=SITE, url=SITE + 'dynamics/',
                  desc='How the generative dynamics produce the problem complex and drive towards the attractor states.',
                  back='../', back_label='Back to the article') +
      '    <div class="genealogy-top wide-top on-band">\n'
      '    <h1 class="page-title"><a class="heading-link title-top" href="#">Dynamics</a></h1>\n'
      '    <p class="page-intro">How the <a class="plain-link" href="../#generative-dynamics">generative dynamics</a> of '
      '<a class="plain-link" href="../"><em>The Metacrisis</em></a> produce its problem complex, and drive towards its attractor states.</p>\n'
      '    </div>\n\n'
      '    <section class="essay-list" aria-label="Dynamics">\n      <ol class="essay-grid">\n' + cards +
      '      </ol>\n    </section>\n' + FOOT.format(b=b, scripts=''))

# a page for each
b = '../../'
for key, view, kicker, title, intro, card, hint in PAGES:
    write('dynamics/%s/index.html' % key,
          HEAD.format(b=b, title='%s — Dynamics — The Metacrisis' % plain(title), site=SITE,
                      url=SITE + 'dynamics/%s/' % key, desc=plain(card), back='../', back_label='Back to Dynamics') +
          '    <div class="genealogy-top on-band">\n'
          '    <p class="genealogy-kicker"><a href="../">Dynamics</a></p>\n'
          '    <h1 class="page-title"><a class="heading-link title-top" href="#">%s</a></h1>\n' % title +
          '    <p class="page-intro">%s</p>\n' % intro +
          '    </div>\n\n'
          '    <section class="dg-view dynamics-view" id="%s" aria-label="%s">\n' % (view, plain(title)) +
          '      <p class="dg-hint">%s</p>\n' % hint +
          '      <figure class="dg-figure dg-wide"></figure>\n'
          '      <div class="dg-panel" aria-live="polite"></div>\n'
          '    </section>\n' + FOOT.format(b=b, scripts=SCRIPTS.format(b=b)))
