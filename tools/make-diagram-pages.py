#!/usr/bin/env python3
"""Write the diagrams page, diagrams/: the article's three parts - the problem
complex, the generative dynamics and the attractor states - drawn as
interactive diagrams from assets/diagrams-data.js by assets/diagrams.js.

The page follows the Models page of complexemergencemodel.systems and the
Typologies page of mechanicsofmetautopia.ai: a title and description that
change with the view; a menu of views (All Diagrams, then each diagram, its
other views in smaller type beneath it), a row above the page or in the left
margin where there is room; a card for each diagram on All Diagrams; and an
address for every view. The diagrams' earlier pages (diagrams/problem-complex/
and the rest) are kept as redirects to their views.

Usage (from the repository root): python3 tools/make-diagram-pages.py
"""
import os

SITE = 'https://maxramsahoye.github.io/themetacrisis/'

HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="{desc}">
  <link id="favicon-ico" rel="icon" href="{b}favicon/favicon-light.ico?v=penrose" sizes="any">
  <link id="favicon-32" rel="icon" type="image/png" sizes="32x32" href="{b}favicon/favicon-32-light.png?v=penrose">
  <link id="favicon-192" rel="icon" type="image/png" sizes="192x192" href="{b}favicon/favicon-192-light.png?v=penrose">
  <link id="favicon-apple" rel="apple-touch-icon" href="{b}favicon/apple-touch-icon-light.png?v=penrose">
  <script>
    try {{
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      var navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      // arriving from another page of this site, or a refresh, or back/forward: fade in
      var fromSite = false;
      try {{ fromSite = !!document.referrer && (function (r, s) {{ return r.origin === s.origin && r.pathname.indexOf(s.pathname) === 0; }})(new URL(document.referrer), new URL('{b}', location.href)); }} catch (e) {{}}
      var vt = 'CSSViewTransitionRule' in window;
      if (vt) document.documentElement.classList.add('vt');
      if ((fromSite || (navEntry && navEntry.type !== 'navigate')) && (!vt || (navEntry && navEntry.type === 'reload'))) document.documentElement.classList.add('page-entering');
    }} catch (e) {{}}
    try {{
      // no theme chosen yet: follow the system setting
      var sys = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      var t = localStorage.getItem('tmc.theme');
      if (t && localStorage.getItem('tmc.themeSystem') !== sys) {{ t = null; localStorage.removeItem('tmc.theme'); }}
      t = t || sys;
      if (t === 'dark') document.documentElement.setAttribute('data-theme', t);
      if (localStorage.getItem('tmc.blueLinks') !== 'off') document.documentElement.classList.add('colour');
      if (localStorage.getItem('tmc.headings') !== 'sans') document.documentElement.classList.add('serif-headings');
      // the band colour (b): crimson by default, or sepia, midnight blue or black
      var band = localStorage.getItem('tmc.bandColour') || 'crimson';
      if (band === 'purple' || band === 'green') band = 'crimson';
      if (band === 'crimson' || band === 'midnight' || band === 'black') document.documentElement.classList.add('band-' + band);
    }} catch (e) {{}}
  </script>
  <!-- ?embed: one diagram alone, for the article, which shows this very
       page in a frame (so the two are always the same); the diagram is chosen
       by the address's #, as usual (after complexemergencemodel.systems) -->
  <script>if (/[?&]embed\\b/.test(location.search)) document.documentElement.classList.add('embed');</script>
  <title>{title}</title>
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="The Metacrisis">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{site}preview.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="{b}assets/site.css?v=dg3" rel="stylesheet">
  <link href="{b}assets/diagrams.css?v=dg32" rel="stylesheet">
  <style>
    .site-footer {{ display: none !important; }}
    html:not([data-theme]) body.no-band :is(.back-arrow, .theme-toggle, .top-nav, .over-band) {{
      --canvas-ink: #000000; --muted: #8c8c8c; --link-blue: #dc143c;
    }}
  </style>
</head>
<body class="no-band diagram-page" data-show="overview-main">
  <a class="back-arrow" href="{back}" aria-label="{back_label}" data-direct>
    <svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter">
      <path d="M10,1.5 L5,6 L18,6 A4,4 0 0 1 18,14 L1,14"/>
      <path d="M10,10.5 L5,6"/>
    </svg>
  </a>
  <main class="page-main">
'''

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
  <script src="{b}assets/diagrams-data.js?v=dg3"></script>
  <script src="{b}assets/categories-data.js?v=cat3"></script>
  <script src="{b}assets/domains-data.js?v=dom1"></script>
  <script src="{b}assets/bridges-data.js?v=br3"></script>
  <script src="{b}assets/decomposed-data.js?v=dc1"></script>
  <script src="{b}assets/decomposed-extra-data.js?v=dx1"></script>
  <script src="{b}assets/diagrams.js?v=dg37"></script>
  <script src="{b}assets/site.js?v=dg3" data-base="{b}"></script>
  <script src="{b}assets/tools.js?v=nav4" data-hide-until=".diagram-top"></script>
</body>
</html>
'''

# the menu of views: each diagram a group, its other views after it
GROUPS = [
    ('All Diagrams', [('overview-main', 'All Diagrams')]),
    ('Problem Complex', [('problem-main', 'Problem Complex'), ('problem-domains-alt', 'Domains')]),
    ('Generative Dynamics', [('generative-main', 'Generative Dynamics'), ('generative-chains-alt', 'Chains'),
                             ('generative-verticals-alt', 'Verticals'), ('generative-decomposed-alt', 'Decomposed'),
                             ('generative-pc-alt', '→ Problem Complex'),
                             ('generative-as-alt', '→ Attractor States')]),
    ('Attractor States', [('attractors-main', 'Attractor States'), ('attractors-matrix-alt', 'Matrix'),
                          ('attractors-interconnections-alt', 'Interconnections')]),
]

# a small drawing of each diagram for its card
THUMBS = {
    'problem-main': (
        '<svg class="ov-thumb" viewBox="0 0 300 180" aria-hidden="true">' +
        ''.join('<line class="t-line" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (a + b) for i, a in enumerate(
            [(150, 12), (222, 54), (222, 126), (150, 168), (78, 126), (78, 54)]) for b in
            [(150, 12), (222, 54), (222, 126), (150, 168), (78, 126), (78, 54)][i + 1:]) +
        '<line class="t-accent" x1="150" y1="12" x2="78" y2="54"/>' +
        ''.join('<circle class="t-ink" cx="%s" cy="%s" r="6"/>' % p for p in
                [(150, 12), (222, 54), (222, 126), (150, 168), (78, 126), (78, 54)]) + '</svg>'),
    'generative-main': (
        '<svg class="ov-thumb" viewBox="0 0 300 180" aria-hidden="true">' +
        '<line class="t-line" x1="40" y1="14" x2="216" y2="14"/><rect class="t-cell" x="40" y="22" width="38" height="30" rx="6"/><rect class="t-cell" x="86" y="22" width="38" height="30" rx="6"/><rect class="t-cell" x="132" y="22" width="38" height="30" rx="6"/><rect class="t-cell" x="178" y="22" width="38" height="30" rx="6"/><line class="t-line" x1="40" y1="68" x2="262" y2="68"/><rect class="t-cell" x="40" y="76" width="38" height="30" rx="6"/><rect class="t-cell-on" x="86" y="76" width="38" height="30" rx="6"/><rect class="t-cell" x="132" y="76" width="38" height="30" rx="6"/><rect class="t-cell" x="178" y="76" width="38" height="30" rx="6"/><rect class="t-cell" x="224" y="76" width="38" height="30" rx="6"/><line class="t-line" x1="40" y1="122" x2="170" y2="122"/><rect class="t-cell" x="40" y="130" width="38" height="30" rx="6"/><rect class="t-cell" x="86" y="130" width="38" height="30" rx="6"/><rect class="t-cell" x="132" y="130" width="38" height="30" rx="6"/>' +
        '</svg>'),
    'attractors-main': (
        '<svg class="ov-thumb" viewBox="0 0 300 180" aria-hidden="true">' +
        '<line class="t-line" x1="150" y1="166" x2="62" y2="62"/><line class="t-line" x1="150" y1="166" x2="238" y2="62"/>' +
        '<line class="t-accent" x1="150" y1="166" x2="150" y2="16"/><polyline class="t-accent" points="140,28 150,16 160,28"/>' +
        '<polyline class="t-line" points="70,74 62,62 76,64"/><polyline class="t-line" points="224,64 238,62 230,74"/>' +
        '<circle class="t-ink" cx="150" cy="166" r="6"/></svg>'),
}

CARDS = [
    ('problem-main', 'Diagram I', 'Problem Complex',
     'The six domains of the problem complex, the crises and possibilities that pass between each pair of them, and the crises within each.',
     'Network &middot; Domains'),
    ('generative-main', 'Diagram II', 'Generative Dynamics',
     'The generative dynamics in their six categories; as chains from emergent civilisational patterns to their ontological roots; traced one by one; decomposed through the Complex Emergence Model; and as they produce the problem complex and drive towards the attractor states.',
     'Categories &middot; Chains &middot; Verticals &middot; Decomposed &middot; &rarr; Problem Complex &middot; &rarr; Attractor States'),
    ('attractors-main', 'Diagram III', 'Attractor States',
     'The three attractors: the trajectories from the world-system, the matrix of their failure modes, and how they drive one another.',
     'Trajectories &middot; Matrix &middot; Interconnections'),
]

SOURCE = ('    <p class="dg-source wide-top">Adapted from <a href="https://maxramsahoye.github.io/themetacrisismap/" target="_blank" rel="noopener">'
          '<em>The Metacrisis Map</em></a>; the page follows the diagram pages of <a href="https://maxramsahoye.github.io/complexemergencemodel.systems/diagram/" '
          'target="_blank" rel="noopener"><em>Complex Emergence</em></a> and <a href="https://maxramsahoye.github.io/mechanicsofmetautopia.ai/diagrams/" '
          'target="_blank" rel="noopener"><em>The Mechanics of Meta-Utopia</em></a>. Terms are defined in '
          '<a href="https://maxramsahoye.github.io/civilisationtheory/" target="_blank" rel="noopener"><em>The Civilisational Map</em></a>.</p>\n')


def section(view_id, hint, wide=False, inner=None, label=''):
    body = inner if inner is not None else '      <figure class="dg-figure%s"></figure>\n' % (' dg-wide' if wide else '')
    return ('    <section class="dg-view" id="%s" aria-label="%s" hidden>\n' % (view_id, label) +
            ('      <p class="dg-hint">%s</p>\n' % hint if hint is not None else '') + body +
            '      <div class="dg-panel" aria-live="polite"></div>\n    </section>\n\n')


MATRIX = (
    '      <div class="dg-matrix">\n'
    '        <div class="dg-head dg-corner"></div>\n'
    '        <div class="dg-head">Unstable uni-polar control</div>\n'
    '        <div class="dg-head">Solves coordination failure</div>\n'
    '        <div class="dg-head dg-row">Unstable multipolar competition</div>\n'
    '        <button class="dg-cell" type="button" data-id="mutual-reinforcement"><small>1.5. Mutual reinforcement</small><span>Catastrophes \u21c4 Dystopias</span></button>\n'
    '        <button class="dg-cell" type="button" data-id="dystopias"><small>2. The second attractor</small><span>Dystopias</span></button>\n'
    '        <div class="dg-head dg-row">Solves power concentration</div>\n'
    '        <button class="dg-cell" type="button" data-id="catastrophes"><small>1. The first attractor</small><span>Catastrophes</span></button>\n'
    '        <button class="dg-cell" type="button" data-id="alignment"><small>3. The third attractor</small><span>Civilisation Alignment</span></button>\n'
    '      </div>\n')


def write(path, html):
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(html)
    print('Wrote', path)


b = '../'
tabs = ''.join(
    '      <div class="tab-group" role="tablist" aria-label="%s">\n' % name +
    ''.join('        <button type="button" role="tab" aria-selected="%s" data-show="%s">%s</button>\n'
            % ('true' if key == 'overview-main' else 'false', key, label) for key, label in buttons) +
    '      </div>\n' for name, buttons in GROUPS)
cards = ''.join(
    '        <button type="button" class="ov-card" data-go="%s">\n          %s\n          <p class="ov-kicker">%s</p>\n'
    '          <h2 class="ov-title">%s</h2>\n          <p class="ov-desc">%s</p>\n          <p class="ov-views">%s</p>\n        </button>\n'
    % (key, THUMBS[key], kicker, title, desc, views) for key, kicker, title, desc, views in CARDS)

page = (HEAD.format(b=b, title='Diagrams \u2014 The Metacrisis', site=SITE, url=SITE + 'diagrams/',
                    desc='The metacrisis as problem complex, generative dynamics and attractor states, drawn as interactive diagrams.',
                    back='../', back_label='Back to the article') +
        '    <div class="diagram-top wide-top">\n'
        '    <div class="diagram-head">\n'
        '    <h1 class="page-title"><a class="heading-link title-top" href="#">Diagrams</a></h1>\n'
        '    <p class="diagram-desc"></p>\n'
        '    </div>\n'
        '    <div class="view-tabs" aria-label="Diagrams">\n' + tabs + '    </div>\n'
        '    </div>\n\n'
        '    <section class="overview-view" aria-label="All Diagrams">\n      <div class="ov-grid">\n' + cards + '      </div>\n    </section>\n\n' +
        section('view-network', 'Select a line or a domain.', label='Problem Complex') +
        '    <section class="dg-view" id="view-domains" aria-label="Problem Complex: Domains" hidden>\n'
        '      <div class="dg-subtabs" role="group" aria-label="Domains"></div>\n'
        '      <p class="dg-hint">Select a domain, then an entry to see its definition.</p>\n'
        '      <figure class="dg-figure dg-wide"></figure>\n'
        '      <div class="dg-panel" aria-live="polite"></div>\n    </section>\n\n' +
        section('view-chains', 'Select a dynamic, or a line to see how one gives rise to the next.', wide=True, label='Generative Dynamics: Chains') +
        section('view-verticals', '', wide=True, label='Generative Dynamics: Verticals',
                inner='      <div class="dg-subtabs" role="group" aria-label="Verticals"></div>\n      <p class="dg-hint"></p>\n'
                      '      <figure class="dg-figure dg-wide"></figure>\n').replace('      <p class="dg-hint"></p>\n      <div class="dg-subtabs"', '      <div class="dg-subtabs"', 1) +
        section('view-categories', 'Select a generator.', wide=True, label='Generative Dynamics: Categories') +
        section('view-decomposed', None, wide=True, label='Generative Dynamics: Decomposed',
                inner='      <div class="dg-subtabs" role="group" aria-label="Categories"></div>\n'
                      '      <p class="dg-hint">Select any combination of scales of agency and structures, or the generator for all of them.</p>\n'
                      '      <figure class="dg-figure dg-wide"></figure>\n') +
                section('view-gd-pc', 'Select any combination of categories, generators, domains and lines; select one again to remove it.', wide=True, label='Generative Dynamics to Problem Complex') +
        section('view-gd-as', 'Select any combination of categories, generators, attractors and lines; select one again to remove it.', wide=True, label='Generative Dynamics to Attractor States') +
                section('view-trajectories', 'Select a trajectory, or the world-system it starts from.', label='Attractor States: Trajectories') +
        section('view-matrix', 'Rows: whether multipolar competition is resolved. Columns: whether control is concentrated.', inner=MATRIX, label='Attractor States: Matrix') +
        section('view-interconnections', 'Select a line to see how one attractor drives the other.', label='Attractor States: Interconnections') +
        FOOT.format(b=b))
write('diagrams/index.html', page)

# the earlier pages, kept as redirects to their views (with the views they
# had as tabs carried across)
REDIRECTS = {
    'problem-complex': ('problem-complex', {'domains': 'problem-complex-domains'}),
    'generative-dynamics': ('generative-dynamics', {'chains': 'generative-dynamics-chains', 'verticals': 'generative-dynamics-verticals',
                                                    'registers': 'generative-dynamics', 'categories': 'generative-dynamics'}),
    'attractor-states': ('attractor-states', {'trajectories': 'attractor-states', 'matrix': 'attractor-states-matrix',
                                              'interconnections': 'attractor-states-interconnections'}),
}
for old, (slug, tabmap) in REDIRECTS.items():
    js_map = '{' + ', '.join("'%s': '%s'" % kv for kv in tabmap.items()) + '}'
    write('diagrams/%s/index.html' % old, '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Diagrams \u2014 The Metacrisis</title>
  <link rel="canonical" href="%sdiagrams/#%s">
  <meta http-equiv="refresh" content="0; url=../#%s">
  <script>
    // this diagram now has a view of its own on the Diagrams page
    var tabs = %s;
    location.replace('../#' + (tabs[location.hash.slice(1)] || '%s'));
  </script>
</head>
<body>
  <p><a href="../#%s">Diagrams</a></p>
</body>
</html>
''' % (SITE, slug, slug, js_map, slug, slug))
