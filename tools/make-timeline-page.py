#!/usr/bin/env python3
"""Write the Timeline page, timeline/: the macrohistorical civilisational
process of the metacrisis, from protocrisis to hypercrisis - the diagram that
closes the (hidden) article of themetacrisisdefined, kept here as
tools/timeline/diagram.svg.

It shares the head of the diagrams pages (tools/make-diagram-pages.py), on
the canvas.

Usage (from the repository root): python3 tools/make-timeline-page.py
"""
import os
import re

SITE = 'https://maxramsahoye.github.io/themetacrisis/'
DEFINED = 'https://maxramsahoye.github.io/themetacrisisdefined/'

src = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", src, re.S).group(1)
HEAD = HEAD.replace('<body class="no-band diagram-page" data-show="overview-main">',
                    '<body class="no-band diagram-page timeline-page desc-wide" data-show="timeline">')
HEAD = re.sub(r'\s*<!-- \?embed:.*?</script>', '', HEAD, flags=re.S)

# the timeline: drawn in the ink, hairline rules, the stages in italic, the
# dates and notes in the muted ink (after themetacrisisdefined)
CSS = '''    .timeline-figure { width: var(--wide-col); margin: 8px 0 140px calc((100% - var(--wide-col)) / 2); }
    .timeline-figure .figure-title { margin: 0; font-family: var(--serif); font-weight: 600; font-size: 28px; line-height: 1.3; text-align: center; }
    .timeline-figure .figure-subtitle { margin: 6px 0 44px; font-family: var(--serif); font-size: 24px; font-style: italic; color: var(--muted); text-align: center; }
    .timeline-figure .figure-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .timeline-figure .diagram { display: block; width: 100%; max-width: 860px; min-width: 560px; height: auto; margin: 0 auto; overflow: visible; font-family: var(--serif); color: var(--canvas-ink); }
    .diagram line, .diagram path { fill: none; stroke: currentColor; stroke-width: 1px; vector-effect: non-scaling-stroke; }
    .diagram .d-dots { stroke: var(--muted); stroke-dasharray: 2 4; stroke-linecap: butt; }
    .diagram .d-head { stroke: var(--muted); stroke-linejoin: miter; }
    .diagram text { fill: currentColor; stroke: none; }
    .diagram .d-label { font-size: 17px; font-weight: 600; }
    .diagram .d-date { font-family: 'IBM Plex Sans', sans-serif; font-size: 12px; letter-spacing: 0.04em; fill: var(--muted); }
    .diagram .d-stage { font-size: 18px; font-style: italic; }
    .diagram .d-note { font-size: 15px; fill: var(--muted); }
    .diagram .d-axis { font-size: 15px; font-style: italic; fill: var(--muted); }
    .timeline-figure figcaption { max-width: 640px; margin: 48px auto 0; font-family: var(--serif); font-size: 19px; line-height: 1.45; color: var(--muted); text-align: center; }
'''

FOOT = '''  </main>
  <a class="site-title" href="{b}">The<br>Metacrisis</a>
  <script src="{b}assets/site.js?v=dg3" data-base="{b}"></script>
  <script src="{b}assets/tools.js?v=nav10" data-hide-until=".diagram-top"></script>
</body>
</html>
'''

svg = open('tools/timeline/diagram.svg', encoding='utf-8').read().strip()

b = '../'
page = (HEAD.format(b=b, title='Timeline — The Metacrisis', site=SITE, url=SITE + 'timeline/',
                    desc='The macrohistorical civilisational process of the metacrisis: from protocrisis to hypercrisis.',
                    back='../', back_label='Back to the article') +
        '    <div class="diagram-top wide-top">\n'
        '    <div class="diagram-head">\n'
        '    <h1 class="page-title"><a class="heading-link title-top" href="#">Timeline</a></h1>\n'
        '    <p class="diagram-desc">The macrohistorical civilisational process of <a class="plain-link" href="../"><em>The Metacrisis</em></a>, '
        'after <a href="' + DEFINED + '" target="_blank" rel="noopener"><em>The Metacrisis Defined</em></a>: its early stage, the protocrisis, '
        'and its late stage, the hypercrisis, from the Neolithic Revolution to the (Artificial) Intelligence Revolution.</p>\n'
        '    </div>\n'
        '    </div>\n\n'
        '    <figure class="timeline-figure">\n'
        '      <p class="figure-title">The Macrohistorical Civilisational Process of the Metacrisis:</p>\n'
        '      <p class="figure-subtitle">From Protocrisis to Hypercrisis</p>\n'
        '      <div class="figure-scroll">\n        ' + svg + '\n      </div>\n'
        '      <figcaption>A diagram introducing the neologisms of the protocrisis and the hypercrisis to indicate the early-stage and '
        'late-stage of the metacrisis and represent a synthesis of the civilisational and modernist views.</figcaption>\n'
        '    </figure>\n' + FOOT.format(b=b))
page = page.replace('  <style>\n', '  <style>\n' + CSS, 1)
os.makedirs('timeline', exist_ok=True)
open('timeline/index.html', 'w', encoding='utf-8').write(page)
print('Wrote timeline/index.html')
