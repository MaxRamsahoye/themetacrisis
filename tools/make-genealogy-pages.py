#!/usr/bin/env python3
"""Write the Genealogy pages: genealogy/ (an index of the genealogies, as
cards, after the Supplements of mechanicsofmetautopia.ai) and a page for each:
the Three Attractors Model and the Multi-Polar Trap. They share the head of
the diagrams pages (tools/make-diagram-pages.py) and the site's chrome.

The genealogies' content lives in tools/genealogy/*.html (an excerpt of the
article's type: paragraphs, h4 labels and dash lists).

Usage (from the repository root): python3 tools/make-genealogy-pages.py
"""
import os
import re

SITE = 'https://maxramsahoye.github.io/themetacrisis/'

# the diagrams pages' head, without their own stylesheet and script settings
src = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", src, re.S).group(1)
HEAD = HEAD.replace('{b}assets/diagrams.css?v=dg', '{b}assets/genealogy.css?v=gen7&amp;d=')
HEAD = re.sub(r'<link href="\{b\}assets/genealogy\.css\?v=gen1&amp;d=[^"]*" rel="stylesheet">',
              '<link href="{b}assets/genealogy.css?v=gen7" rel="stylesheet">', HEAD)
# (with a band at the top, as on mechanicsofmetautopia.ai's Supplements: the corner
# controls and the top menu take the band's colours over it)
HEAD = HEAD.replace('<body class="no-band diagram-page" data-show="overview-main">', '<body class="genealogy-page">')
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
  <script src="{b}assets/site.js?v=dg3" data-base="{b}"></script>
  <script src="{b}assets/tools.js?v=nav8" data-hide-until=".genealogy-top"></script>
</body>
</html>
'''

PAGES = [
    ('three-attractors', 'Genealogy 1', 'The Three Attractors Model',
     'From Polybius&rsquo; anacyclosis to Hobbes&rsquo; Leviathan, Acemoglu and Robinson&rsquo;s narrow corridor and Bostrom&rsquo;s vulnerable world.'),
    ('multi-polar-trap', 'Genealogy 2', 'The Multi-Polar Trap',
     'Its family of traps, problems and dilemmas &ndash; from the Hobbesian trap and the prisoner&rsquo;s dilemma to the red queen effect and crab mentality &ndash; as The Civilisational Map sets them out.'),
]


def write(path, html):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(html)
    print('Wrote', path)


# the index
b = '../'
cards = ''.join(
    '        <li><a class="essay-card" href="%s/">\n          <p class="card-kicker">%s</p>\n'
    '          <h2 class="card-title">%s</h2>\n          <p class="card-desc">%s</p>\n        </a></li>\n'
    % (key, kicker, title, desc) for key, kicker, title, desc in PAGES)
write('genealogy/index.html',
      HEAD.format(b=b, title='Genealogy — The Metacrisis', site=SITE, url=SITE + 'genealogy/',
                  desc='The genealogies of the three attractors model and the multi-polar trap.',
                  back='../', back_label='Back to the article') +
      '    <div class="genealogy-top wide-top on-band">\n'
      '    <h1 class="page-title"><a class="heading-link title-top" href="#">Genealogy</a></h1>\n'
      '    <p class="page-intro">The genealogies of two frames of <a class="plain-link" href="../"><em>The Metacrisis</em></a>: '
      'the three attractors model and the multi-polar trap.</p>\n'
      '    </div>\n\n'
      '    <section class="essay-list" aria-label="Genealogy">\n      <ol class="essay-grid">\n' + cards +
      '      </ol>\n    </section>\n' + FOOT.format(b=b))

# a page for each
for key, kicker, title, desc in PAGES:
    b = '../../'
    body = open('tools/genealogy/%s.html' % key, encoding='utf-8').read().rstrip() + '\n'
    write('genealogy/%s/index.html' % key,
          HEAD.format(b=b, title='%s — Genealogy — The Metacrisis' % title, site=SITE,
                      url=SITE + 'genealogy/%s/' % key, desc=re.sub(r'<[^>]+>|&[a-z]+;', '', desc),
                      back='../', back_label='Back to Genealogy') +
          '    <div class="genealogy-top on-band">\n'
          '    <p class="genealogy-kicker"><a href="../">Genealogy</a></p>\n'
          '    <h1 class="page-title"><a class="heading-link title-top" href="#">%s</a></h1>\n' % title +
          '    </div>\n\n'
          '    <article class="genealogy-body">\n' + body +
          '    </article>\n' + FOOT.format(b=b))
