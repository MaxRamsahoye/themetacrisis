#!/usr/bin/env python3
"""Write the Readings page, readings/: a live copy of the Reading List of
civilisationresearchparadigm. In the browser the page fetches that list
(from the same host, maxramsahoye.github.io) and shows it as it now stands;
the copy written in here, taken from a checkout of that site when this is
run, shows until it arrives, or wherever it cannot be fetched.

It shares the head of the Genealogy pages (tools/make-genealogy-pages.py):
the band at the top, the corner controls.

Usage (from the repository root):
  python3 tools/make-readings-page.py path/to/civilisationresearchparadigm/readings/index.html
"""
import os
import re
import sys

SITE = 'https://maxramsahoye.github.io/themetacrisis/'
SOURCE = 'https://maxramsahoye.github.io/civilisationresearchparadigm/readings/'

src = open(sys.argv[1], encoding='utf-8').read()
CSS = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
# (the corner name is placed by the Genealogy pages' own styles)
CSS = re.sub(r'\s*/\* \(the site.s name pinned.*?(?=\n    \.rl-top \{)', '\n', CSS, flags=re.S)
CSS = CSS.replace('.site-footer { display: none !important; }', '')
TOP = re.search(r'<div class="rl-top-inner">(.*?)\n      </div>\n    </div>\n\n    <div class="rl-main">', src, re.S).group(1)
MAIN = re.search(r'<div class="rl-main">(.*?)\n  </main>', src, re.S).group(1)
MAIN = MAIN[:MAIN.rstrip().rfind('</div>')].rstrip()


def absolute(html):
    # (its own links, made to lead back to that site)
    return re.sub(r'href="(?!https?:|#|mailto:)([^"]*)"', lambda m: 'href="' + SOURCE + m.group(1) + '"', html)


TOP, MAIN = absolute(TOP), absolute(MAIN)

gsrc = open('tools/make-genealogy-pages.py', encoding='utf-8').read()
dsrc = open('tools/make-diagram-pages.py', encoding='utf-8').read()
HEAD = re.search(r"HEAD = '''(.*?)'''", dsrc, re.S).group(1)
HEAD = HEAD.replace('{b}assets/diagrams.css?v=', '{b}assets/genealogy.css?v=gen8&amp;d=')
HEAD = HEAD.replace('<body class="no-band diagram-page" data-show="overview-main">', '<body class="genealogy-page readings-page">')
HEAD = re.sub(r'\s*<!-- \?embed:.*?</script>', '', HEAD, flags=re.S)

SCRIPT = '''  <script>
    // the live copy: the Reading List fetched from civilisationresearchparadigm
    // as it now stands, its links made to lead back there; the copy above
    // stays wherever it cannot be fetched
    (function () {
      var url = location.hostname === 'maxramsahoye.github.io' ? '/civilisationresearchparadigm/readings/' : '%s';
      if (!window.fetch || !window.DOMParser) return;
      fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (text) {
        var doc = new DOMParser().parseFromString(text, 'text/html');
        var top = doc.querySelector('.rl-top-inner'), main = doc.querySelector('.rl-main');
        if (!top || !main) return;
        [top, main].forEach(function (root) {
          root.querySelectorAll('a[href]').forEach(function (a) {
            var h = a.getAttribute('href');
            if (h && h.charAt(0) !== '#' && !/^(https?:|mailto:)/.test(h)) a.setAttribute('href', new URL(h, '%s').href);
          });
        });
        document.querySelector('.rl-top-inner').innerHTML = top.innerHTML;
        document.querySelector('.rl-main').innerHTML = main.innerHTML;
        if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
      }).catch(function () {});
    })();
  </script>
''' % (SOURCE, SOURCE)

FOOT = '''  </main>
  <button class="scroll-top-btn" type="button" aria-label="Scroll to top">
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round">
      <polygon points="14,9.078 20.328,18.922 14,15.969 7.672,18.922"/>
    </svg>
  </button>
  <script>
    (function () {
      var up = document.querySelector('.scroll-top-btn');
      function show() { up.classList.toggle('visible', window.scrollY > 600); }
      window.addEventListener('scroll', show, { passive: true });
      show();
    })();
  </script>
''' + SCRIPT + '''  <a class="site-title" href="../">The<br>Metacrisis</a>
  <script src="../assets/site.js?v=dg3" data-base="../"></script>
  <script src="../assets/tools.js?v=nav11" data-hide-until=".rl-top"></script>
</body>
</html>
'''

b = '../'
page = (HEAD.format(b=b, title='Readings — The Metacrisis', site=SITE, url=SITE + 'readings/',
                    desc='A reading list for civilisation research, from The Civilisation Research Paradigm.',
                    back='../', back_label='Back to the article') +
        '    <div class="rl-top on-band">\n      <div class="rl-top-inner">' + TOP + '\n      </div>\n    </div>\n\n'
        '    <div class="rl-main">' + MAIN + '\n    </div>\n' + FOOT)
page = page.replace('  <style>\n', '  <style>\n' + CSS + '\n    /* (on this site: the band reaches the top of the page) */\n'
                    '    .readings-page .page-main { max-width: none; padding: 0 !important; margin: 0 !important; }\n'
                    '    @media (max-width: 600px) { .readings-page .rl-top { padding-top: 156px; } }\n', 1)
os.makedirs('readings', exist_ok=True)
open('readings/index.html', 'w', encoding='utf-8').write(page)
print('Wrote readings/index.html')
