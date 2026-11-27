#!/usr/bin/env python3
"""Write the diagram pages: diagrams/ (the index) and a page for each part of
the article - the problem complex, the generative dynamics and the attractor
states. Each shares the site's head (theme, band, favicons, type) and its
chrome (back arrow, title, theme key), and is drawn by assets/diagrams.js
from assets/diagrams-data.js.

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
  <link href="{b}assets/site.css?v=dg1" rel="stylesheet">
  <link href="{b}assets/diagrams.css?v=dg1" rel="stylesheet">
  <style>
    .site-footer, .top-nav {{ display: none !important; }}
    html:not([data-theme]) body.no-band :is(.back-arrow, .theme-toggle, .top-nav, .over-band) {{
      --canvas-ink: #000000; --muted: #8c8c8c; --link-blue: #dc143c;
    }}
    /* the site's name pinned in the top-right corner */
    .site-title, body.footer-in-view .site-title {{
      position: fixed; z-index: 10; top: 32px; right: 40px; left: auto; bottom: auto;
      margin: 0; text-align: right; opacity: 1; pointer-events: auto;
    }}
    @media (max-width: 960px) {{ .site-title, body.footer-in-view .site-title {{ top: 26px; right: 24px; }} }}
    @media (max-width: 900px) {{ .site-title, body.footer-in-view .site-title {{ position: absolute; }} }}
    @media (max-width: 600px) {{ .site-title, body.footer-in-view .site-title {{ top: 22px; right: 16px; }} }}
  </style>
</head>
<body class="no-band diagram-page" data-diagram="{key}">
  <a class="back-arrow" href="{back}" aria-label="{back_label}" data-direct>
    <svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter">
      <path d="M10,1.5 L5,6 L18,6 A4,4 0 0 1 18,14 L1,14"/>
      <path d="M10,10.5 L5,6"/>
    </svg>
  </a>
  <main class="dg-main">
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
{scripts}  <script src="{b}assets/site.js?v=dg1" data-base="{b}"></script>
  <script src="{b}assets/tools.js?v=dg1"></script>
</body>
</html>
'''

PAGES = [
    ('problem-complex', 'I', 'Problem Complex',
     'The six domains of the problem complex and the crises, and possibilities, that pass between each pair of them.'),
    ('generative-dynamics', 'II', 'Generative Dynamics',
     'The generative dynamics as chains, from emergent civilisational patterns down to their ontological roots, as verticals and as registers.'),
    ('attractor-states', 'III', 'Attractor States',
     'The three attractors: the trajectories from the world-system, the matrix of their two failure modes, and how they drive one another.'),
]

SOURCE = ('<p class="dg-source">Adapted from <a href="https://maxramsahoye.github.io/themetacrisismap/" target="_blank" rel="noopener">'
          '<em>The Metacrisis Map</em></a>. Terms are defined in <a href="https://maxramsahoye.github.io/civilisationtheory/" '
          'target="_blank" rel="noopener"><em>The Civilisational Map</em></a>.</p>\n')

# little drawings for the index: a hexagon of six, a chain of three, a fan of three
ICONS = {
    'problem-complex': '<svg viewBox="0 0 120 104" aria-hidden="true">' + ''.join(
        '<line class="dg-ic-line" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (a + b) for a, b in [
            ((60, 4), (108, 32)), ((60, 4), (108, 72)), ((60, 4), (60, 100)), ((60, 4), (12, 72)), ((60, 4), (12, 32)),
            ((108, 32), (108, 72)), ((108, 32), (60, 100)), ((108, 32), (12, 72)), ((108, 32), (12, 32)),
            ((108, 72), (60, 100)), ((108, 72), (12, 72)), ((108, 72), (12, 32)),
            ((60, 100), (12, 72)), ((60, 100), (12, 32)), ((12, 72), (12, 32))]) +
        '<line class="dg-ic-accent" x1="60" y1="4" x2="12" y2="72"/>' + ''.join(
        '<circle class="dg-ic-ink" cx="%s" cy="%s" r="5"/>' % p for p in [(60, 4), (108, 32), (108, 72), (60, 100), (12, 72), (12, 32)]) + '</svg>',
    'generative-dynamics': '<svg viewBox="0 0 120 104" aria-hidden="true">' +
        '<rect class="dg-ic-fill" x="6" y="2" width="108" height="22" rx="5"/>' +
        ''.join('<line class="dg-ic-line" x1="%s" y1="24" x2="%s" y2="40"/>' % (a, b) for a in (22, 60, 98) for b in (22, 60, 98)) +
        ''.join('<rect class="dg-ic-fill" x="%s" y="%s" width="32" height="16" rx="4"/>' % (x - 16, y) for x in (22, 60, 98) for y in (40, 63, 86)) +
        '<line class="dg-ic-accent" x1="60" y1="56" x2="60" y2="63"/><line class="dg-ic-accent" x1="60" y1="79" x2="60" y2="86"/>' + '</svg>',
    'attractor-states': '<svg viewBox="0 0 120 104" aria-hidden="true">' +
        '<line class="dg-ic-line" x1="60" y1="96" x2="8" y2="36"/><line class="dg-ic-line" x1="60" y1="96" x2="112" y2="36"/>' +
        '<line class="dg-ic-accent" x1="60" y1="96" x2="60" y2="8"/>' +
        '<polyline class="dg-ic-accent" points="52,18 60,8 68,18"/>' +
        '<circle class="dg-ic-ink" cx="60" cy="96" r="5"/></svg>',
}


def pager(i):
    prev = PAGES[i - 1] if i > 0 else None
    nxt = PAGES[i + 1] if i < len(PAGES) - 1 else None
    out = '    <nav class="dg-pager" aria-label="Diagrams">\n'
    if prev:
        out += '      <a href="../%s/"><small>%s. Previous</small>%s</a>\n' % (prev[0], prev[1], prev[2])
    else:
        out += '      <a href="../../#problem-complex"><small>The article</small>Problem Complex</a>\n'
    if nxt:
        out += '      <a class="dg-next" href="../%s/"><small>%s. Next</small>%s</a>\n' % (nxt[0], nxt[1], nxt[2])
    else:
        out += '      <a class="dg-next" href="../"><small>All diagrams</small>Diagrams</a>\n'
    return out + '    </nav>\n'


def tabs(views):
    return ('    <div class="dg-tabs" role="tablist">\n' +
            ''.join('      <button class="dg-tab" type="button" role="tab" data-view="%s">%s</button>\n' % v for v in views) +
            '    </div>\n')


def view(name, hint, wide=False, extra=''):
    return ('    <section class="dg-view" id="view-%s" role="tabpanel">\n' % name +
            '      <p class="dg-hint">%s</p>\n' % hint + extra +
            ('      <figure class="dg-figure%s"></figure>\n' % (' dg-wide' if wide else '') if not extra else '') +
            '      <div class="dg-panel" aria-live="polite"></div>\n    </section>\n')


BODIES = {
    'problem-complex': lambda: (
        '    <p class="dg-lede">What makes the crises of the metacrisis a complex rather than a list is that they compound one another. '
        'Each line joins two of the <a href="../../#six-domains">six domains</a>: select one to see the crises each drives in the other, '
        'and the possibilities that run the other way; select a domain to see its lines.</p>\n' +
        '    <section class="dg-view" id="view-network">\n      <p class="dg-hint">Select a line or a domain.</p>\n'
        '      <figure class="dg-figure"></figure>\n      <div class="dg-panel" aria-live="polite"></div>\n    </section>\n'),
    'generative-dynamics': lambda: (
        '    <p class="dg-lede">The <a href="../../#generative-dynamics">generative dynamics</a> that (re)produce the problem complex, in two views: '
        'as <em>chains</em>, in which three emergent civilisational patterns run down through game, systems and evolutionary theory to '
        'ontological roots; as <em>verticals</em>, single dynamics traced from their roots to what they give rise to; and as <em>registers</em>, '
        'the disciplinary lenses through which each can be read.</p>\n' +
        tabs([('chains', 'Chains'), ('verticals', 'Verticals'), ('registers', 'Registers')]) +
        view('chains', 'Select a dynamic, or a line to see how one gives rise to the next.', wide=True) +
        '    <section class="dg-view" id="view-verticals" role="tabpanel">\n'
        '      <div class="dg-subtabs" role="group" aria-label="Verticals"></div>\n'
        '      <p class="dg-hint"></p>\n'
        '      <figure class="dg-figure dg-wide"></figure>\n'
        '      <div class="dg-panel" aria-live="polite"></div>\n    </section>\n' +
        view('registers', 'Select a dynamic. The map reads them in seven registers; the article folds techno-economic into the systems-theoretic, and ontological-phenomenological into the epistemic-ontological.', wide=True)),
    'attractor-states': lambda: (
        '    <p class="dg-lede">The <a href="../../#attractor-states">attractor states</a> towards which the generative dynamics vector: '
        'the three trajectories from the world-system as it stands, the matrix of the two failure modes they resolve or leave open, '
        'and the ways the attractors drive one another.</p>\n' +
        tabs([('trajectories', 'Trajectories'), ('matrix', 'Matrix'), ('interconnections', 'Interconnections')]) +
        view('trajectories', 'Select a trajectory, or the world-system it starts from.') +
        view('matrix', 'Rows: whether multipolar competition is resolved. Columns: whether control is concentrated.', extra=(
            '      <div class="dg-matrix">\n'
            '        <div class="dg-head dg-corner"></div>\n'
            '        <div class="dg-head">Unstable uni-polar control</div>\n'
            '        <div class="dg-head">Solves coordination failure</div>\n'
            '        <div class="dg-head dg-row">Unstable multipolar competition</div>\n'
            '        <button class="dg-cell" type="button" data-id="mutual-reinforcement"><small>1.5. Mutual reinforcement</small><span>Catastrophes ⇄ Dystopias</span></button>\n'
            '        <button class="dg-cell" type="button" data-id="dystopias"><small>2. The second attractor</small><span>Dystopias</span></button>\n'
            '        <div class="dg-head dg-row">Solves power concentration</div>\n'
            '        <button class="dg-cell" type="button" data-id="catastrophes"><small>1. The first attractor</small><span>Catastrophes</span></button>\n'
            '        <button class="dg-cell" type="button" data-id="alignment"><small>3. The third attractor</small><span>Civilisation Alignment</span></button>\n'
            '      </div>\n')) +
        view('interconnections', 'Select a line to see how one attractor drives the other.')),
}


def write(path, html):
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(html)
    print('Wrote', path)


# the index of diagrams
b = '../'
cards = ''.join(
    '      <li><a class="dg-card" href="%s/">%s<div><small>%s</small><h2>%s</h2><p>%s</p></div></a></li>\n'
    % (key, ICONS[key], num, title, desc) for key, num, title, desc in PAGES)
write('diagrams/index.html',
      HEAD.format(b=b, key='index', title='Diagrams — The Metacrisis', site=SITE, url=SITE + 'diagrams/',
                  desc='The metacrisis as problem complex, generative dynamics and attractor states, drawn as interactive diagrams.',
                  back='../', back_label='Back to the article') +
      '    <p class="dg-kicker"><a href="../">The Metacrisis</a></p>\n'
      '    <h1 class="dg-title">Diagrams</h1>\n'
      '    <p class="dg-lede">The article&rsquo;s three parts drawn as interactive diagrams: what is in crisis, what produces the crisis, and where it leads.</p>\n'
      '    <ul class="dg-cards">\n' + cards + '    </ul>\n' + SOURCE +
      FOOT.format(b=b, scripts=''))

# a page for each part
for i, (key, num, title, desc) in enumerate(PAGES):
    b = '../../'
    write('diagrams/%s/index.html' % key,
          HEAD.format(b=b, key=key, title='%s — Diagrams — The Metacrisis' % title, site=SITE, url=SITE + 'diagrams/%s/' % key,
                      desc=desc, back='../', back_label='Back to the diagrams') +
          '    <p class="dg-kicker"><a href="../">Diagrams</a> &middot; %s</p>\n' % num +
          '    <h1 class="dg-title">%s</h1>\n' % title +
          BODIES[key]() + SOURCE + pager(i) +
          FOOT.format(b=b, scripts='  <script src="%sassets/diagrams-data.js?v=dg1"></script>\n  <script src="%sassets/diagrams.js?v=dg1"></script>\n' % (b, b)))
