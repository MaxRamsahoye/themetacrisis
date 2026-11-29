// The diagrams page: the problem complex, the generative dynamics and the
// attractor states, drawn as SVG from the data in diagrams-data.js (after
// themetacrisismap), on one page with a view for each (see views() below,
// after the Models page of complexemergencemodel.systems and the Typologies
// page of mechanicsofmetautopia.ai). A selected line or node is described in
// the panel beneath it.
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  // ---- helpers ----------------------------------------------------------

  var decoder = document.createElement('textarea');
  function plain(html) { decoder.innerHTML = html; return decoder.value; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // words onto lines of at most n characters, breaking long compounds after
  // their hyphens
  function wrap(text, n) {
    var tokens = [];
    plain(text).split(/\s+/).forEach(function (w) {
      if (w.length <= n) { tokens.push(w); return; }
      var parts = w.split(/(?<=-)/);
      parts.forEach(function (p, i) { tokens.push(i < parts.length - 1 ? p + '\u0000' : p); });
    });
    var lines = [], line = '';
    tokens.forEach(function (t) {
      var glue = line === '' || /\u0000$/.test(line) ? '' : ' ';
      var next = line + glue + t;
      if (line && next.replace(/\u0000/g, '').length > n) { lines.push(line); line = t; }
      else line = next;
    });
    if (line) lines.push(line);
    return lines.map(function (l) { return l.replace(/\u0000/g, ''); });
  }

  function textBlock(x, y, lines, size, cls, lh) {
    lh = lh || size * 1.25;
    var y0 = y - (lines.length - 1) * lh / 2;
    return '<text class="' + (cls || '') + '" x="' + x + '" y="' + y0 + '" font-size="' + size + '" text-anchor="middle" dominant-baseline="middle">' +
      lines.map(function (l, i) { return '<tspan x="' + x + '" dy="' + (i ? lh : 0) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
  }

  // an open chevron pointing along (ux, uy), its tip at (x, y)
  function chevron(x, y, ux, uy, s) {
    var px = -uy, py = ux;
    return (x - ux * s + px * s) + ',' + (y - uy * s + py * s) + ' ' + x + ',' + y + ' ' + (x - ux * s - px * s) + ',' + (y - uy * s - py * s);
  }

  function edgeSvg(id, x1, y1, x2, y2, arrows, label) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    var marks = (arrows || []).map(function (a) {
      var t = a[0], dir = a[1];
      return '<polyline class="dg-arrow" points="' + chevron(x1 + dx * t, y1 + dy * t, ux * dir, uy * dir, 11) + '"/>';
    }).join('');
    return '<g class="dg-edge" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
      '<line class="dg-stroke" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>' + marks +
      '<line class="dg-hit" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/></g>';
  }

  // a box, its name in the article's serif; opts.accent: a bar of the
  // accent down its left side
  function boxSvg(id, cx, cy, w, h, title, size, chars, opts) {
    var lines = wrap(title, chars), x = cx - w / 2, y = cy - h / 2;
    return '<g class="dg-node" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(plain(title)) + '">' +
      '<rect class="dg-box" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' +
      (opts && opts.accent ? '<rect class="dg-accent" x="' + (x + 1) + '" y="' + (y + 14) + '" width="4" height="' + (h - 28) + '" rx="2"/>' : '') +
      textBlock(cx, cy, lines, size, 'dg-label dg-serif', size * 1.18) + '</g>';
  }

  // a connection that curves from one box down into another, ending in a
  // small solid arrowhead
  function curveSvg(id, x1, y1, x2, y2, label) {
    var dy = y2 - y1, end = y2 - 9;
    var d = 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + (y1 + dy * 0.55) + ' ' + x2 + ',' + (end - dy * 0.45) + ' ' + x2 + ',' + end;
    return '<g class="dg-edge" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
      '<path class="dg-stroke dg-curve" d="' + d + '"/>' +
      '<polygon class="dg-arrowhead" points="' + (x2 - 5.5) + ',' + (end - 1) + ' ' + (x2 + 5.5) + ',' + (end - 1) + ' ' + x2 + ',' + (y2 - 1) + '"/>' +
      '<path class="dg-hit" d="' + d + '"/></g>';
  }

  // a connection that curves from one box across into another, left to
  // right, ending in a small solid arrowhead; opts.dashed for a dashed line
  function hcurveSvg(id, x1, y1, x2, y2, label, opts) {
    var end = x2 - 9, dx = end - x1;
    var d = 'M' + x1 + ',' + y1 + ' C' + (x1 + dx * 0.5) + ',' + y1 + ' ' + (end - dx * 0.5) + ',' + y2 + ' ' + end + ',' + y2;
    return '<g class="dg-edge' + (opts && opts.dashed ? ' dg-dashed' : '') + '" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
      '<path class="dg-stroke dg-curve" d="' + d + '"/>' +
      '<polygon class="dg-arrowhead" points="' + (end - 1) + ',' + (y2 - 5.5) + ' ' + (end - 1) + ',' + (y2 + 5.5) + ' ' + (x2 - 1) + ',' + y2 + '"/>' +
      '<path class="dg-hit" d="' + d + '"/></g>';
  }

  // a straight connection from one box to another, ending in a small solid
  // arrowhead along its direction
  function straightSvg(id, x1, y1, x2, y2, label) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
    var ex = x2 - ux * 9, ey = y2 - uy * 9;
    var d = 'M' + x1 + ',' + y1 + ' L' + ex + ',' + ey;
    var head = (ex + px * 5.5) + ',' + (ey + py * 5.5) + ' ' + (ex - px * 5.5) + ',' + (ey - py * 5.5) + ' ' + (x2 - ux) + ',' + (y2 - uy);
    return '<g class="dg-edge" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
      '<path class="dg-stroke dg-curve" d="' + d + '"/><polygon class="dg-arrowhead" points="' + head + '"/>' +
      '<path class="dg-hit" d="' + d + '"/></g>';
  }

  // a connection at right angles: down from one box to a shared rail,
  // across, and down into another, ending in a small solid arrowhead
  function elbowSvg(id, x1, y1, x2, y2, railY, label) {
    var end = y2 - 9;
    var d = 'M' + x1 + ',' + y1 + ' V' + railY + ' H' + x2 + ' V' + end;
    return '<g class="dg-edge" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
      '<path class="dg-stroke dg-curve" d="' + d + '" stroke-linejoin="round"/>' +
      '<polygon class="dg-arrowhead" points="' + (x2 - 5.5) + ',' + (end - 1) + ' ' + (x2 + 5.5) + ',' + (end - 1) + ' ' + x2 + ',' + (y2 - 1) + '"/>' +
      '<path class="dg-hit" d="M' + x2 + ',' + railY + ' V' + end + '"/></g>';
  }

  function svg(el, viewBox, inner) {
    el.innerHTML = '<svg xmlns="' + NS + '" viewBox="' + viewBox + '" role="img">' + inner + '</svg>';
    return el.firstChild;
  }

  function list(items) {
    return '<ul>' + items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
  }

  // selection within one drawing: marks the chosen line or node, and runs
  // its handler; Enter and Space choose as a click does
  function selectable(root, onPick) {
    function pick(el) {
      root.querySelectorAll('.is-on, .is-near').forEach(function (n) { n.classList.remove('is-on', 'is-near'); });
      el.classList.add('is-on');
      onPick(el.getAttribute('data-id'), el);
    }
    root.addEventListener('click', function (e) {
      var el = e.target.closest('.dg-edge, .dg-node');
      if (el && root.contains(el)) pick(el);
    });
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var el = e.target.closest('.dg-edge, .dg-node');
      if (!el) return;
      e.preventDefault();
      pick(el);
    });
    return function (id) {
      var el = root.querySelector('[data-id="' + id + '"]');
      if (el) pick(el);
    };
  }

  function panel(view) { return view.querySelector('.dg-panel'); }

  // the views, as on the Models page of complexemergencemodel.systems and
  // the Typologies page of mechanicsofmetautopia.ai: All Diagrams, or one
  // view of one diagram, at its own address; the title and description
  // above change with it
  var OVERVIEW_DESC = 'The three parts of <a class="plain-link" href="../"><em>The Metacrisis</em></a> drawn as interactive diagrams.';
  var VIEWS = {
    'overview-main': { title: 'Diagrams', slug: '', desc: OVERVIEW_DESC },
    'problem-main': { section: 'view-network', title: 'Problem Complex', slug: 'problem-complex', wideDesc: true,
      desc: 'What makes the crises of the metacrisis a complex rather than a list is that they compound one another. Each line joins two of the <a href="../#problem-complex">six domains</a>: select one to see the crises each drives in the other, and the possibilities that run the other way; select a domain to see its lines.' },
    'problem-domains-alt': { section: 'view-domains', title: 'Problem Complex: Domains', slug: 'problem-complex-domains',
      desc: 'Each domain of the <a href="../#problem-complex">problem complex</a> as <a href="https://maxramsahoye.github.io/civilisationtheory/" target="_blank" rel="noopener"><em>The Civilisational Map</em></a> sets it out: the crises, trajectories and risks within it, branch by branch.' },
    'generative-main': { section: 'view-categories', title: 'Generative Dynamics: Categories', slug: 'generative-dynamics',
      desc: 'The generative dynamics in their six categories, as <a href="https://maxramsahoye.github.io/civilisationtheory/" target="_blank" rel="noopener"><em>The Civilisational Map</em></a> and the <a href="../#categorisation">article</a> set them out: from the game-theoretic to the mytho-poetic.' },
    'generative-chains-alt': { section: 'view-chains', title: 'Generative Dynamics: Chains', slug: 'generative-dynamics-chains',
      desc: 'The <a href="../#generative-dynamics">generative dynamics</a> as chains: three emergent civilisational patterns running down through geopolitics and economics, game, systems and evolutionary theory, to their ontological roots.' },
    'generative-verticals-alt': { section: 'view-verticals', title: 'Generative Dynamics: Verticals', slug: 'generative-dynamics-verticals',
      desc: 'Single generative dynamics traced from their roots, through each order, to what they give rise to &ndash; and the generative conditions of existential risk, and of existential flourishing.' },
    'attractors-main': { section: 'view-trajectories', title: 'Attractor States: Trajectories', slug: 'attractor-states',
      desc: 'The <a href="../#attractor-states">attractor states</a> towards which the generative dynamics vector: the three trajectories from the world-system as it stands.' },
    'attractors-matrix-alt': { section: 'view-matrix', title: 'Attractor States: Matrix', slug: 'attractor-states-matrix', wideDesc: true,
      desc: 'The attractors as a matrix of the two failure modes they resolve or leave open: multipolar competition, and the concentration of control.' },
    'attractors-interconnections-alt': { section: 'view-interconnections', title: 'Attractor States: Interconnections', slug: 'attractor-states-interconnections',
      desc: 'How the attractors drive one another: the fear of catastrophe legitimating control, control provoking fragmentation, and each standing in the way of alignment.' }
  };

  // (the Dynamics page: the generative dynamics' two bridges, as views of
  // their own, with the same menu, title and description)
  var DYN_VIEWS = {
    'dynamics-pc': { section: 'view-gd-pc', title: 'Generative Dynamics → Problem Complex', slug: 'problem-complex', wideDesc: true,
      desc: 'How the <a href="../#generative-dynamics">generative dynamics</a> (re)produce the <a href="../#problem-complex">problem complex</a>: each category of generators, and each generator, linked to the crises it gives rise to across the six domains.' },
    'dynamics-as': { section: 'view-gd-as', title: 'Generative Dynamics → Attractor States', slug: 'attractor-states', wideDesc: true,
      desc: 'How the <a href="../#generative-dynamics">generative dynamics</a> vector towards the <a href="../#attractor-states">attractor states</a>: decentralised destruction by default, centralised control as a counter-reaction and, dashed, the third attractor, reached only by inverting them.' }
  };

  function views() {
    var body = document.body;
    var dyn = body.classList.contains('dynamics-page');
    var VW = dyn ? DYN_VIEWS : VIEWS, HOME = dyn ? 'dynamics-pc' : 'overview-main', NAME = dyn ? 'Dynamics' : 'Diagrams';
    var titleLink = document.querySelector('.diagram-top .page-title a');
    var desc = document.querySelector('.diagram-desc');
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.view-tabs [data-show]'));
    var overview = document.querySelector('.overview-view');
    var show = HOME;

    function render(push) {
      var v = VW[show];
      body.setAttribute('data-show', show);
      // a short title: its description keeps the full text width
      body.classList.toggle('desc-wide', !!v.wideDesc);
      buttons.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-show') === show ? 'true' : 'false'); });
      if (overview) overview.hidden = show !== 'overview-main';
      Object.keys(VW).forEach(function (k) {
        if (VW[k].section) document.getElementById(VW[k].section).hidden = k !== show;
      });
      titleLink.textContent = v.title;
      document.title = (show === 'overview-main' ? NAME : v.title + ' — ' + NAME) + ' — The Metacrisis';
      desc.innerHTML = v.desc;
      if (push) try { history.replaceState(null, '', v.slug ? '#' + v.slug : location.pathname); } catch (e) {}
      fitDesc();
      flashMenu();
    }

    // the menu in the margin shows for two seconds whenever a view opens
    var flashTimer;
    function flashMenu() {
      body.classList.add('menu-flash');
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { body.classList.remove('menu-flash'); }, 2000);
    }

    // a diagram's description runs exactly the length of its title's
    // longest line, however the title wraps
    function fitDesc() {
      desc.style.minWidth = '';
      if (show === 'overview-main' || VW[show].wideDesc) return;
      var left = titleLink.getBoundingClientRect().left, right = left;
      Array.prototype.forEach.call(titleLink.getClientRects(), function (r) { right = Math.max(right, r.right); });
      desc.style.minWidth = Math.round(right - left) + 'px';
    }
    window.addEventListener('resize', fitDesc);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitDesc);

    function fromAddress() {
      show = HOME;
      if (dyn) { Object.keys(VW).forEach(function (k) { if (location.hash === '#' + VW[k].slug) show = k; }); return; }
      // (the Categories' earlier addresses open it, now the main view)
      // (Decomposed, once a view here, now pages of its own)
      if (location.hash === '#generative-dynamics-decomposed') { location.replace('../decomposed/'); return; }
      // (and the generative dynamics' bridges, now Dynamics)
      var moved = { '#generative-dynamics-problem-complex': '../dynamics/#problem-complex', '#generative-dynamics-attractor-states': '../dynamics/#attractor-states' };
      if (moved[location.hash]) { location.replace(moved[location.hash]); return; }
      var hash = /^#generative-dynamics-(registers|categories)$/.test(location.hash) ? '#generative-dynamics' : location.hash;
      Object.keys(VW).forEach(function (k) { if (VW[k].slug && hash === '#' + VW[k].slug) show = k; });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show = b.getAttribute('data-show'); render(true); });
    });
    document.querySelectorAll('.ov-card[data-go]').forEach(function (c) {
      c.addEventListener('click', function () { show = c.getAttribute('data-go'); render(true); window.scrollTo({ top: 0 }); });
    });
    // the title goes back to All Diagrams
    titleLink.addEventListener('click', function (e) {
      if (show === HOME) return;
      e.preventDefault();
      show = HOME;
      render(true);
    });
    window.addEventListener('hashchange', function () { fromAddress(); render(false); });
    fromAddress();
    render(false);

    // the menu in the left margin fades in while the pointer is within the
    // left fifth of the window (not when the menu is a row above the page)
    var tabs = document.querySelector('.view-tabs');
    function sideMode() {
      var cs = getComputedStyle(tabs);
      body.classList.toggle('side-menu', cs.position === 'absolute' && cs.flexDirection === 'column');
    }
    document.addEventListener('mousemove', function (e) {
      sideMode();
      body.classList.toggle('menu-near', e.clientX < window.innerWidth / 5);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { body.classList.remove('menu-near'); });
    window.addEventListener('resize', sideMode);
    sideMode();
  }

  // ---- I. the problem complex -------------------------------------------

  var DOMAINS = [
    { id: 'ai', label: 'Technological', ang: -Math.PI / 2,
      desc: 'Power amplification: nuclear weapons, synthetic biology and, above all here, artificial intelligence, giving states, small groups and individuals a destructive reach that advances faster than the institutions, norms and wisdom needed to control it.' },
    { id: 'macro', label: 'Macroeconomic', ang: -Math.PI / 6,
      desc: 'Major disruption: financial instability, unsustainable debt, the displacement of work by technology and the ageing of populations, each straining the growth-dependent model on which modern economies rely.' },
    { id: 'cult', label: 'Cultural', ang: Math.PI / 6,
      desc: 'Collective sensemaking: the breakdown of a society’s shared capacity to understand what is happening, agree on what is true and deliberate about what to do – the sensemaking and meaning crises.' },
    { id: 'bio', label: 'Bio-Psycho-Social', ang: Math.PI / 2,
      desc: 'Population-level pathology: the decline of physical, mental and social health across whole populations – chronic disease, mental illness, loneliness and the spread of dark triad traits.' },
    { id: 'eco', label: 'Ecological', ang: 5 * Math.PI / 6,
      desc: 'Substrate destruction: climate, biodiversity, soils, water and the biogeochemical cycles that keep the Earth habitable. Its limits are physical, and it undermines every other system by degrading the ground they stand on.' },
    { id: 'geo', label: 'Geopolitical', ang: 7 * Math.PI / 6,
      desc: 'World-order contestation: rising and established powers, rival civilisational blocs and new technologies of conflict raising the risk of a third world war at a time when global problems demand cooperation.' }
  ];

  function problemComplex() {
    var view = document.getElementById('view-network');
    var cx = 500, cy = 500, R = 380, LR = 455;
    var byId = {};
    DOMAINS.forEach(function (d) {
      d.x = cx + R * Math.cos(d.ang); d.y = cy + R * Math.sin(d.ang);
      d.lx = cx + LR * Math.cos(d.ang); d.ly = cy + LR * Math.sin(d.ang);
      byId[d.id] = d;
    });
    // each pair once, in the order its interactions are written (A on B first)
    var edges = '';
    var keys = Object.keys(hexInteractions);
    keys.forEach(function (k) {
      var ab = k.split('-'), A = byId[ab[0]], B = byId[ab[1]];
      var L = Math.hypot(B.x - A.x, B.y - A.y);
      var t = L > 700 ? [0.42, 0.58] : [0.25, 0.75];
      edges += edgeSvg(k, A.x, A.y, B.x, B.y, [[t[0], -1], [t[1], 1]], A.label + ' and ' + B.label);
    });
    var nodes = DOMAINS.map(function (d) {
      var anchor = Math.abs(Math.cos(d.ang)) < 0.2 ? 'middle' : (Math.cos(d.ang) > 0 ? 'start' : 'end');
      var ly = d.ly + (Math.abs(Math.cos(d.ang)) < 0.2 ? (Math.sin(d.ang) < 0 ? -6 : 10) : 0);
      return '<g class="dg-node" data-id="' + d.id + '" tabindex="0" role="button" aria-label="' + d.label + '">' +
        '<circle class="dg-dot" cx="' + d.x + '" cy="' + d.y + '" r="13"/>' +
        '<circle cx="' + d.x + '" cy="' + d.y + '" r="34" fill="transparent"/>' +
        '<text class="dg-label" x="' + (anchor === 'middle' ? d.x : d.x + (anchor === 'start' ? 34 : -34)) + '" y="' + ly + '" font-size="36" text-anchor="' + anchor + '" dominant-baseline="middle">' + d.label + '</text></g>';
    }).join('');
    var root = svg(view.querySelector('.dg-figure'), '-150 0 1300 1000', '<g>' + edges + '</g><g>' + nodes + '</g>');
    var out = panel(view);
    var choose = selectable(root, function (id, el) {
      if (el.classList.contains('dg-node')) {
        var d = byId[id];
        root.querySelectorAll('.dg-edge').forEach(function (e) {
          if (e.getAttribute('data-id').split('-').indexOf(id) >= 0) e.classList.add('is-near');
        });
        out.innerHTML = '<p class="dg-eyebrow">Domain</p><h2>' + d.label + '</h2><p>' + d.desc + '</p>' +
          '<p class="dg-hint">Select one of its five lines to see how it acts on, and is acted on by, the other domains.</p>';
        return;
      }
      var ab = id.split('-'), A = byId[ab[0]].label, B = byId[ab[1]].label, x = hexInteractions[id];
      out.innerHTML = '<p class="dg-eyebrow">Interaction</p><h2>' + A + ' ⇄ ' + B + '</h2>' +
        '<div class="dg-pair">' +
        '<div><h3>' + A + ' → ' + B + ': crises</h3>' + list(x.c1) + '</div>' +
        '<div><h3>' + B + ' → ' + A + ': crises</h3>' + list(x.c2) + '</div>' +
        '<div class="dg-good"><h3>' + A + ' → ' + B + ': possibilities</h3>' + list(x.ch1) + '</div>' +
        '<div class="dg-good"><h3>' + B + ' → ' + A + ': possibilities</h3>' + list(x.ch2) + '</div>' +
        '</div>';
    });
    choose('ai-geo');
  }

  // the domains: each the Civilisational Map's tree beneath it
  // (domains-data.js), drawn left to right - the domain, its branches, and
  // theirs - each parent centred on its own; a domain chosen at a time
  function problemDomains() {
    var view = document.getElementById('view-domains');
    if (!view || typeof ctDomains === 'undefined') return;
    var bar = view.querySelector('.dg-subtabs'), fig = view.querySelector('.dg-figure'), out = panel(view);
    var short = function (d) { return d.title.split(':')[0].replace(/ Crisis$/, ''); };
    bar.innerHTML = ctDomains.map(function (d) { return '<button class="dg-subtab" type="button" data-key="' + d.id + '">' + short(d) + '</button>'; }).join('');
    var COLX = [130, 470, 860], COLW = [230, 330, 330], ROW = 62, H = 48, TOP = 40, BRANCH_GAP = 34;
    function draw(d) {
      var byId = {}, cur = TOP, nodes = [], links = '', firstBranch = true;
      // places: each leaf a row of its own; a parent at the middle of its
      // children; a gap between one branch of the domain and the next
      function place(n, depth, parent) {
        n.depth = depth; n.parentNode = parent; byId[n.id] = n;
        if (depth === 1) { if (!firstBranch) cur += BRANCH_GAP; firstBranch = false; }
        if (!n.children.length || depth === 2) { n.y = cur + H / 2; cur += ROW; }
        else {
          n.children.forEach(function (c) { place(c, depth + 1, n); });
          n.y = (n.children[0].y + n.children[n.children.length - 1].y) / 2;
        }
        nodes.push(n);
      }
      place(d, 0, null);
      nodes.forEach(function (n) {
        if (!n.parentNode) return;
        var p = n.parentNode, x1 = COLX[p.depth] + COLW[p.depth] / 2, x2 = COLX[n.depth] - COLW[n.depth] / 2, xm = x1 + 22;
        links += '<path class="dg-bracket" d="M' + x1 + ',' + p.y + ' H' + xm + ' V' + n.y + ' H' + (x2 - 1) + '"/>';
      });
      var boxes = nodes.map(function (n) {
        var w = COLW[n.depth], h = n.depth === 0 ? 76 : H, size = n.depth === 0 ? 20 : 17;
        var title = n.depth === 0 ? n.title.replace(': ', ': ') : n.title;
        return boxSvg(n.id, COLX[n.depth], n.y, w, h, n.depth === 0 ? short(n) + ' Crisis' : title, size, n.depth === 0 ? 20 : 34);
      }).join('');
      var hgt = cur + 10;
      var root = svg(fig, '0 0 1200 ' + Math.max(hgt, 160), '<g>' + links + '</g><g>' + boxes + '</g>');
      var choose = selectable(root, function (id) {
        var n = byId[id], trail = [], p = n.parentNode;
        while (p) { trail.unshift(p.depth === 0 ? short(p) + ' Crisis' : p.title); p = p.parentNode; }
        out.innerHTML = '<p class="dg-eyebrow">' + (trail.length ? trail.join(' &middot; ') : 'Domain of the problem complex') + '</p><h2>' + n.title + '</h2><p>' + n.desc + '</p>' +
          '<p class="dg-hint">Its entry in <a href="https://maxramsahoye.github.io/civilisationtheory/#' + n.id + '" target="_blank" rel="noopener">The Civilisational Map</a>.</p>';
      });
      choose(d.id);
    }
    function show(id) {
      var d = ctDomains.filter(function (x) { return x.id === id; })[0] || ctDomains[0];
      bar.querySelectorAll('.dg-subtab').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-key') === d.id ? 'true' : 'false'); });
      draw(d);
    }
    bar.addEventListener('click', function (e) { var b = e.target.closest('.dg-subtab'); if (b) show(b.getAttribute('data-key')); });
    show(ctDomains[0].id);
  }

  // ---- II. the generative dynamics --------------------------------------

  function concept(id) {
    for (var i = 0; i < genConcepts.length; i++) if (genConcepts[i].id === id) return genConcepts[i];
    return null;
  }

  function conceptPanel(out, id, eyebrow) {
    var c = concept(id);
    if (!c) return;
    var links = Object.keys(genInterconnections).filter(function (k) { return k.indexOf(id + '-') === 0 || k.slice(-id.length - 1) === '-' + id; });
    var related = links.map(function (k) {
      var other = k.indexOf(id + '-') === 0 ? k.slice(id.length + 1) : k.slice(0, k.length - id.length - 1);
      var o = concept(other);
      return o ? '<strong>' + (o.shortTitle || o.title) + ':</strong> ' + genInterconnections[k] : '';
    }).filter(Boolean);
    out.innerHTML = '<p class="dg-eyebrow">' + eyebrow + '</p><h2>' + c.title + '</h2><p>' + c.desc + '</p>' +
      (related.length ? '<h3 class="dg-eyebrow" style="margin-top:22px">Connections</h3>' + list(related) : '');
  }

  var LEVELS = ['Emergent Civilisational Patterns', 'Geopolitical / Macroeconomic / Mass-Psychological', 'Game / Systems / Evolutionary Theory', 'Ontological / Phenomenological'];

  function generativeChains() {
    var view = document.getElementById('view-chains');
    var W = 290, H = 96, xs = [345, 685, 1025], ys = [70, 290, 450, 610];
    var pos = {};
    var origins = genConcepts.filter(function (c) { return c.group === 'origin'; });
    origins.forEach(function (c, i) { pos[c.id] = { x: xs[i], y: ys[0] }; });
    genChainLanes.forEach(function (lane, i) { lane.ids.forEach(function (id, j) { pos[id] = { x: xs[i], y: ys[j + 1] }; }); });
    // (a faint wash down each column)
    var bg = '';
    xs.forEach(function (x) { bg += '<rect class="dg-wash" x="' + (x - W / 2 - 18) + '" y="' + (ys[1] - H / 2 - 18) + '" width="' + (W + 36) + '" height="' + (ys[3] - ys[1] + H + 36) + '" rx="22"/>'; });
    var labels = LEVELS.map(function (l, i) { return textBlock(88, ys[i], wrap(l, 17), 12.5, 'dg-small', 17); }).join('');
    var edges = genChainEdges.map(function (e) {
      var A = pos[e[0]], B = pos[e[1]];
      return curveSvg(e[0] + '-' + e[1], A.x, A.y + H / 2, B.x, B.y - H / 2, plain(concept(e[0]).title) + ' to ' + plain(concept(e[1]).title));
    }).join('');
    var nodes = Object.keys(pos).map(function (id) { return boxSvg(id, pos[id].x, pos[id].y, W, H, concept(id).title, 22, 24); }).join('');
    var root = svg(view.querySelector('.dg-figure'), '0 0 1200 690', bg + labels + '<g>' + edges + '</g><g>' + nodes + '</g>');
    var out = panel(view);
    var choose = selectable(root, function (id, el) {
      if (el.classList.contains('dg-node')) { conceptPanel(out, id, concept(id).group === 'origin' ? 'Emergent pattern' : 'Generative dynamic'); return; }
      var ab = null;
      genChainEdges.forEach(function (e) { if (e[0] + '-' + e[1] === id) ab = e; });
      out.innerHTML = '<p class="dg-eyebrow">How one gives rise to the next</p><h2>' + concept(ab[0]).title + ' → ' + concept(ab[1]).title + '</h2><p>' + (genInterconnections[id] || '') + '</p>';
    });
    choose('exp-tech-accel');
  }

  // the categories: as The Civilisational Map has them (categories-data.js),
  // and as the article sets them out; a row for each, its generators in the
  // Map's order, any sub-entries after their own, in a dashed outline
  function generativeCategories() {
    var view = document.getElementById('view-categories');
    var byId = {};
    ctCategories.forEach(function (c, n) { c.items.forEach(function (it) { it.cat = c.label; it.n = n; byId[it.id] = it; }); });
    // two columns of categories, side by side in the article's order; in
    // each, the main generators three to a row, any sub-entries on a row of
    // their own beneath their generator, set in a little, a bracket down to
    // them; each pair of categories as tall as the taller
    var W = 172, H = 96, PITCH = 186, PER = 3, GAPY = 16, SUB = H + 46, COLS = [30, 616];
    function block(c, n, x0, y0) {
      var out = '', y = y0 + 32;
      var cx = function (col) { return x0 + col * PITCH + W / 2; };
      var tops = c.items.filter(function (it) { return !it.parent; });
      var at = {};
      tops.forEach(function (it, j) { at[it.id] = { col: j % PER, cy: y + 16 + H / 2 + Math.floor(j / PER) * (H + GAPY) }; });
      var width = Math.min(tops.length, PER) * PITCH - (PITCH - W);
      // (the category's name, with its count of generators, selectable: all
      // its generators in the panel)
      out += '<g class="dg-node dg-cathead" data-id="cat:' + n + '" tabindex="0" role="button" aria-label="' + esc(c.label) + ': all ' + c.items.length + ' generators">' +
        '<rect x="' + (x0 - 6) + '" y="' + (y - 38) + '" width="' + (PER * PITCH - (PITCH - W) + 12) + '" height="30" fill="transparent"/>' +
        '<text class="dg-small" x="' + x0 + '" y="' + (y - 18) + '" font-size="13"><tspan class="dg-num">' + (n < 9 ? '0' : '') + (n + 1) + '</tspan><tspan dx="10">' + c.label + '</tspan>' +
        '<tspan class="dg-count" dx="8">(' + c.items.length + ')</tspan></text></g>';
      out += '<line class="dg-rule" x1="' + x0 + '" y1="' + (y - 4) + '" x2="' + (x0 + Math.max(width, PER * PITCH - (PITCH - W))) + '" y2="' + (y - 4) + '"/>';
      var bottom = y + 16 + Math.ceil(tops.length / PER) * (H + GAPY) - GAPY;
      tops.forEach(function (it) {
        var kids = c.items.filter(function (k) { return k.parent === it.id; });
        if (!kids.length) return;
        var p = at[it.id], subY = bottom - H / 2 + SUB, rail = p.cy + H / 2 + 22, indent = 8, SW = W - 16;
        var kx = kids.map(function (k, i) { return cx(Math.min(p.col + i, PER - 1) + (p.col + i >= PER ? 0 : 0)) + indent; });
        // (more sub-entries than the row holds: start them from the left)
        if (p.col + kids.length > PER) kx = kids.map(function (k, i) { return cx(i) + indent; });
        var d = 'M' + cx(p.col) + ',' + (p.cy + H / 2) + ' V' + rail + ' H' + Math.max.apply(null, kx.concat([cx(p.col)]));
        if (Math.min.apply(null, kx) < cx(p.col)) d += ' M' + cx(p.col) + ',' + rail + ' H' + Math.min.apply(null, kx);
        kx.forEach(function (x2) { d += ' M' + x2 + ',' + rail + ' V' + (subY - H / 2); });
        out += '<path class="dg-bracket" d="' + d + '"/>';
        kids.forEach(function (k, i) { out += boxSvg(k.id, kx[i], subY, SW, H, k.title, 17, 17).replace('class="dg-node"', 'class="dg-node dg-sub"'); });
        bottom = subY + H / 2;
      });
      tops.forEach(function (it) { out += boxSvg(it.id, cx(at[it.id].col), at[it.id].cy, W, H, it.title, 17, 18); });
      return { svg: out, height: bottom - y0 };
    }
    var inner = '', y = 34;
    for (var r = 0; r < ctCategories.length; r += 2) {
      var pair = [ctCategories[r], ctCategories[r + 1]].filter(Boolean);
      var hs = pair.map(function (c, k) { var bl = block(c, r + k, COLS[k], y); inner += bl.svg; return bl.height; });
      y += Math.max.apply(null, hs) + 56;
    }
    var root = svg(view.querySelector('.dg-figure'), '0 10 1200 ' + (y - 20), inner);
    var out = panel(view);
    var choose = selectable(root, function (id) {
      if (id.indexOf('cat:') === 0) {
        // (a category: all its generators selected, and each in the panel)
        var cat = ctCategories[+id.slice(4)];
        cat.items.forEach(function (it) { var nd = root.querySelector('.dg-node[data-id="' + it.id + '"]'); if (nd) nd.classList.add('is-on'); });
        out.innerHTML = '<p class="dg-eyebrow">Category &middot; ' + cat.items.length + ' generators</p><h2>' + cat.label + '</h2>' +
          cat.items.map(function (it) {
            var parent = it.parent && byId[it.parent];
            return '<div class="dg-block"><p class="dg-eyebrow">' + (parent ? parent.title : cat.label) + '</p><h3 class="dg-gen-title">' + it.title + '</h3><p>' + it.desc + '</p>' +
              '<p class="dg-hint">Its entry in <a href="https://maxramsahoye.github.io/civilisationtheory/#' + it.id + '" target="_blank" rel="noopener">The Civilisational Map</a>.</p></div>';
          }).join('');
        return;
      }
      var it = byId[id], parent = it.parent && byId[it.parent];
      var link = '<a href="https://maxramsahoye.github.io/civilisationtheory/#' + it.id + '" target="_blank" rel="noopener">The Civilisational Map</a>';
      out.innerHTML = '<p class="dg-eyebrow">' + it.cat + (parent ? ' &middot; ' + parent.title : '') + '</p><h2>' + it.title + '</h2><p>' + it.desc + '</p>' +
        '<p class="dg-hint">Its entry in ' + link + '.</p>';
    });
    choose('multipolar-trap');
  }

  // the verticals: one generative dynamic (or the conditions of an outcome)
  // as tiers, its root at the bottom and what it gives rise to above;
  // the lines carry it upwards, through a bus between each pair of tiers
  var VERTICALS = [
    { key: 'mpt', name: 'The Multi-Polar Trap', tiers: function () { return genVerticals.mpt; },
      hint: 'From structural separation at the root, through the multipolar trap and its races, to the planetary multiplier of exponential techno-economic development.' },
    { key: 'nmo', name: 'Narrow Metric Optimisation', tiers: function () { return genVerticals.nmo; },
      hint: 'From isolated problem-solving, through narrow metric optimisation and its instantiations across institutions, to perverse incentives and negative externalities.' },
    { key: 'risk', name: 'Conditions of Existential Risk', tiers: function () { return genConditionsDiagrams['existential-risk']; },
      hint: 'The generative conditions of existential risk, read from the bottom up: from scarcity and divergence, through the dynamics and structure they produce, to self-termination.' },
    { key: 'flourishing', name: 'Conditions of Existential Flourishing', tiers: function () { return genConditionsDiagrams['existential-flourishing']; },
      hint: 'Their inverse: from post-scarcity and cultural convergence, through the dynamics and structure they make possible, to existential security and flourishing.' }
  ];

  function drawVertical(fig, out, v) {
    var tiers = v.tiers();
    var X0 = 230, X1 = 1180, BH = 96, PITCH = 176, GAP = 16, top = 40;
    var rows = tiers.map(function (t, i) {
      var n = t.boxes.length, w = Math.min(320, (X1 - X0 - GAP * (n - 1)) / n);
      var span = n * w + GAP * (n - 1), x = X0 + (X1 - X0 - span) / 2;
      return { tier: t, y: top + i * PITCH + BH / 2, w: w, xs: t.boxes.map(function (b, j) { return x + j * (w + GAP) + w / 2; }) };
    });
    var lines = '', labels = '', nodes = '';
    rows.forEach(function (r, i) {
      labels += textBlock(105, r.y, wrap(r.tier.label, 18), 13, 'dg-small', 17);
      var size = r.w < 170 ? 16 : 20, chars = Math.max(12, Math.floor(r.w / (size * 0.5)));
      r.tier.boxes.forEach(function (b, j) { nodes += boxSvg(v.key + '-' + i + '-' + j, r.xs[j], r.y, r.w, BH, b.title, size, chars); });
      var below = rows[i + 1];
      if (!below) return;
      // from each box below up to a bus, and from the bus up into each box above
      var yTop = r.y + BH / 2, yBot = below.y - BH / 2, yBus = (yTop + yBot) / 2;
      var xsAll = r.xs.concat(below.xs);
      below.xs.forEach(function (x) { lines += '<line class="dg-wire" x1="' + x + '" y1="' + yBot + '" x2="' + x + '" y2="' + yBus + '"/>'; });
      if (xsAll.length > 2 || r.xs[0] !== below.xs[0]) lines += '<line class="dg-wire" x1="' + Math.min.apply(null, xsAll) + '" y1="' + yBus + '" x2="' + Math.max.apply(null, xsAll) + '" y2="' + yBus + '"/>';
      r.xs.forEach(function (x) {
        lines += '<line class="dg-wire" x1="' + x + '" y1="' + yBus + '" x2="' + x + '" y2="' + (yTop + 3) + '"/>' +
          '<polyline class="dg-wire" points="' + chevron(x, yTop + 2, 0, -1, 8) + '"/>';
      });
    });
    var h = top + rows.length * PITCH - (PITCH - BH) + 30;
    var root = svg(fig, '0 0 1200 ' + h, '<g>' + lines + '</g>' + labels + '<g>' + nodes + '</g>');
    var choose = selectable(root, function (id) {
      var ij = id.split('-').slice(-2).map(Number), t = tiers[ij[0]], b = t.boxes[ij[1]];
      var from = tiers[ij[0] + 1], to = tiers[ij[0] - 1];
      out.innerHTML = '<p class="dg-eyebrow">' + esc(t.label) + '</p><h2>' + esc(b.title) + '</h2><p>' + b.desc + '</p>' +
        (from ? '<p class="dg-hint">Arises from: ' + from.boxes.map(function (x) { return esc(x.title); }).join(', ') + '.</p>' : '') +
        (to ? '<p class="dg-hint">Gives rise to: ' + to.boxes.map(function (x) { return esc(x.title); }).join(', ') + '.</p>' : '');
    });
    choose(v.key + '-' + (tiers.length - 1) + '-0');
  }

  function generativeVerticals() {
    var view = document.getElementById('view-verticals');
    var bar = view.querySelector('.dg-subtabs'), fig = view.querySelector('.dg-figure'), out = panel(view), hint = view.querySelector('.dg-hint');
    bar.innerHTML = VERTICALS.map(function (v) { return '<button class="dg-subtab" type="button" data-key="' + v.key + '">' + v.name + '</button>'; }).join('');
    function show(key) {
      var v = VERTICALS.filter(function (x) { return x.key === key; })[0] || VERTICALS[0];
      bar.querySelectorAll('.dg-subtab').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-key') === v.key ? 'true' : 'false'); });
      hint.textContent = v.hint + ' Select a dynamic.';
      drawVertical(fig, out, v);
    }
    bar.addEventListener('click', function (e) { var b = e.target.closest('.dg-subtab'); if (b) show(b.getAttribute('data-key')); });
    show('mpt');
  }

  // the generative dynamics decomposed (decomposed-data.js, after the
  // Complex Emergence Model): one dynamic at a time, chosen from a row of
  // tabs; the dynamic above, as the metastructure's system dynamics, and
  // beneath it what it is at each scale of agency and in each
  // civilisational structure. A selection selects all it is joined to
  function generativeDecomposed() {
    var view = document.getElementById('view-decomposed');
    if (!view || typeof gdDecomposed === 'undefined' || typeof ctCategories === 'undefined') return;
    var bar = view.querySelector('.dg-subtabs'), fig = view.querySelector('.dg-figure'), out = panel(view);
    if (!bar) { bar = document.createElement('div'); bar.className = 'dg-subtabs'; view.insertBefore(bar, view.firstChild); }
    // every generator of The Civilisational Map: the model's own three in
    // its words, the rest decomposed after it (decomposed-extra-data.js)
    var STRUCTS = gdDecomposed[0].parts;
    var cemById = {};
    gdDecomposed.forEach(function (d) { cemById[d.id] = d; });
    var all = [], byKey = {};
    ctCategories.forEach(function (c) {
      c.items.forEach(function (it) {
        var cem = cemById[(typeof gdDecomposedFromCem !== 'undefined' && gdDecomposedFromCem[it.id]) || ''];
        var extra = typeof gdDecomposedExtra !== 'undefined' && gdDecomposedExtra[it.id];
        if (!cem && !extra) return;
        var d = cem ? { id: it.id, title: it.title, desc: cem.desc, quote: cem.quote, source: cem.source, parts: cem.parts, anchor: cem.anchor, cem: cem.title }
          : { id: it.id, title: it.title, desc: it.desc, quote: '', source: '', anchor: '',
              parts: STRUCTS.map(function (st, i) { return { structure: st.structure, name: st.name, text: extra[i] }; }) };
        d.cat = c.label;
        all.push(d); byKey[d.id] = d;
      });
    });
    gdDecomposed = all;
    // (two rows of tabs: the categories, then the chosen category's generators)
    var bar2 = document.createElement('div');
    bar2.className = 'dg-subtabs dg-subtabs-2';
    bar2.setAttribute('role', 'group');
    bar2.setAttribute('aria-label', 'Generators');
    bar.parentNode.insertBefore(bar2, bar.nextSibling);
    bar.innerHTML = ctCategories.map(function (c) { return '<button class="dg-subtab" type="button" data-cat="' + esc(c.label) + '">' + c.label + '</button>'; }).join('');
    function fillGens(cat) {
      bar.querySelectorAll('.dg-subtab').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cat') === cat ? 'true' : 'false'); });
      bar2.setAttribute('data-of', 'Generators: ' + plain(cat));
      bar2.innerHTML = all.filter(function (d) { return d.cat === cat; }).map(function (d) { return '<button class="dg-subtab" type="button" data-key="' + d.id + '">' + d.title + '</button>'; }).join('');
    }
    var GX = 600, GY = 112, GW = 460, GH = 136, CY = 450, CW = 150, CH = 152;
    var XS = [105, 267, 429, 625, 787, 949, 1111];
    var GROUPS = [['Scales of Agency', 0, 3], ['Civilisational Structures', 3, 7]];
    function sub(svgText, cx, cy, label) {
      return svgText.replace('</text></g>', '</text><text class="dg-small" x="' + cx + '" y="' + (cy + CH / 2 - 20) + '" font-size="11" text-anchor="middle">' + esc(label) + '</text></g>');
    }
    function draw(d) {
      var lines = '', cards = '', heads = '';
      GROUPS.forEach(function (g) {
        var x0 = XS[g[1]] - CW / 2, x1 = XS[g[2] - 1] + CW / 2;
        // (the group's name beneath its cards, under a rule)
        var yb = CY - 8 + CH / 2;
        heads += '<line class="dg-rule" x1="' + x0 + '" y1="' + (yb + 22) + '" x2="' + x1 + '" y2="' + (yb + 22) + '"/>' +
          '<text class="dg-small" x="' + x0 + '" y="' + (yb + 44) + '" font-size="13">' + g[0] + '</text>';
      });
      d.parts.forEach(function (pt, i) {
        var id = 'part-' + i, x = XS[i], sx = GX + (x - GX) * 0.32;
        // (one line down from the dynamic to a rail, then down to each)
        var top = GY - 8 + GH / 2, bot = CY - 8 - CH / 2;
        lines += elbowSvg('gd--' + id, GX, top, x, bot, top + (bot - top) * 0.5, plain(d.title) + ' in the ' + pt.structure);
        var b = boxSvg(id, x, CY - 8, CW, CH, pt.name, 18, 13);
        cards += sub(b, x, CY, pt.structure);
      });
      var g = boxSvg('gd', GX, GY - 8, GW, GH, d.title, 27, 30);
      g = g.replace('</text></g>', '</text><text class="dg-small" x="' + GX + '" y="' + (GY + GH / 2 - 20) + '" font-size="11.5" text-anchor="middle">Metastructure &#183; System Dynamics</text></g>');
      var root = svg(fig, '0 20 1200 ' + (CY + CH / 2 + 50), heads + '<g>' + lines + '</g><g>' + g + cards + '</g>');
      // (every curve and drop, and the cards at each end, with a selection)
      function on(partId) {
        var e = root.querySelector('.dg-edge[data-id="gd--' + partId + '"]'), c = root.querySelector('.dg-node[data-id="' + partId + '"]');
        [e, c].forEach(function (n) { if (n) n.classList.add('is-on'); });
        // (drawn last, so that its share of the trunk and rail shows over the rest)
        if (e) e.parentNode.appendChild(e);
        root.querySelector('.dg-node[data-id="gd"]').classList.add('is-on');
      }
      // (any combination of scales and structures, each click adding or
      // removing one; the dynamic itself, or none, all of them)
      var picks = [];
      function paint() {
        root.querySelectorAll('.is-on').forEach(function (n) { n.classList.remove('is-on'); });
        var ids = picks.length ? picks : d.parts.map(function (pt, i) { return 'part-' + i; });
        ids.forEach(on);
        // (the decomposition as a table, after the Matrices of
        // complexemergencemodel.systems: a row for each scale of agency and
        // structure; with picks, their rows alone, in the order of the model)
        var rows = d.parts.map(function (pt, i) { return { pt: pt, id: 'part-' + i }; })
          .filter(function (r) { return !picks.length || picks.indexOf(r.id) >= 0; });
        var lead = typeof gdLeads !== 'undefined' && gdLeads[d.id];
        var table = '<div class="mx-scroll"><table class="mx-table"><thead><tr><th scope="col">Structure</th><th scope="col">' + d.title + '</th></tr>' +
          (lead ? '<tr class="mx-lead"><td>Scales of agency and civilisational structures</td><td>' + lead + '</td></tr>' : '') + '</thead><tbody>' +
          rows.map(function (r) { return '<tr><th scope="row">' + r.pt.structure + ' <span>' + r.pt.name + '</span></th><td>' + r.pt.text + '</td></tr>'; }).join('') +
          '</tbody></table></div>';
        out.innerHTML = '<p class="dg-eyebrow">' + d.cat + ' &middot; metastructure</p><h2>' + d.title + '</h2><p>' + d.desc + '</p>' +
          (d.quote ? '<blockquote class="dg-quote"><p>' + d.quote + '</p><p class="dg-quote-source">' + d.source + '</p></blockquote>' : '') +
          '<h3 class="dg-eyebrow" style="margin-top:88px">Decomposed' + (picks.length ? ' &middot; ' + picks.length + ' of ' + d.parts.length : '') + '</h3>' +
          table + sourceNote(d) +
          (picks.length ? '<p class="dg-hint">Select any combination of scales and structures; select one again to remove it, or the generator for all of them.</p>' : '');
      }
      function pickEl(el) {
        var id = el.getAttribute('data-id');
        if (id === 'gd') picks = [];
        else {
          var partId = id.replace(/^gd--/, ''), i = picks.indexOf(partId);
          if (i >= 0) picks.splice(i, 1); else picks.push(partId);
        }
        paint();
      }
      root.addEventListener('click', function (e) {
        var el = e.target.closest('.dg-edge, .dg-node');
        if (el && root.contains(el)) pickEl(el);
      });
      root.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var el = e.target.closest('.dg-edge, .dg-node');
        if (!el) return;
        e.preventDefault();
        pickEl(el);
      });
      paint();
    }
    // (the model's own three in its words; the rest after it, their
    // definitions from The Civilisational Map)
    function sourceNote(d) {
      var map = '<a href="https://maxramsahoye.github.io/civilisationtheory/#' + d.id + '" target="_blank" rel="noopener">The Civilisational Map</a>';
      return d.cem ? '<p class="dg-hint dg-source-note">From <a href="' + cemSource + '#' + d.anchor + '" target="_blank" rel="noopener"><em>The Complex Emergence Model</em></a>' +
          (plain(d.cem) !== plain(d.title) ? ', as ' + d.cem : '') + '; its entry in ' + map + '.</p>'
        : '<p class="dg-hint dg-source-note">Decomposed after <a href="' + cemSource + '" target="_blank" rel="noopener"><em>The Complex Emergence Model</em></a>; its definition from ' + map + '.</p>';
    }
    function show(key) {
      var d = byKey[key] || all[0];
      fillGens(d.cat);
      bar2.querySelectorAll('.dg-subtab').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-key') === d.id ? 'true' : 'false'); });
      draw(d);
      // (the chosen generator in the address, so that it can be linked to)
      if (document.body.classList.contains('decomposed-page')) try { history.replaceState(null, '', '#' + d.id); } catch (e) {}
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.dg-subtab');
      if (b) show(all.filter(function (d) { return d.cat === b.getAttribute('data-cat'); })[0].id);
    });
    bar2.addEventListener('click', function (e) { var b = e.target.closest('.dg-subtab'); if (b) show(b.getAttribute('data-key')); });
    show(byKey[location.hash.slice(1)] ? location.hash.slice(1) : 'multipolar-trap');
  }

  // ---- the bridges: the generative dynamics to the problem complex, and
  // to the attractor states (bridges-data.js) -----------------------------
  // the six categories down the left, one of them chosen at a time (the
  // first to begin with); the chosen category's generators beside it, any
  // sub-entries set in beneath their own; what they generate down the
  // right, a line from each generator to each thing it gives rise to.
  // A generator, or what it leads to, shows its lines; a line, how
  function bridge(viewId, targets, catLinks, opts) {
    var view = document.getElementById(viewId);
    if (!view || typeof bridgeCategories === 'undefined' || typeof ctCategories === 'undefined') return;
    var fig = view.querySelector('.dg-figure'), out = panel(view);
    var AX = 125, AW = 210, AH = 62, BX = 500, BW = 270, BH = 74, CX = 1035, CW = 290, CH = 80;
    var TOP = 100, MIN_SPAN = 500, GP = 88;
    var gens = {}, catOfGen = {};
    ctCategories.forEach(function (c, i) { c.items.forEach(function (it) { gens[it.id] = it; catOfGen[it.id] = bridgeCategories[i].id; }); });
    var catItems = {};
    bridgeCategories.forEach(function (c, i) { catItems[c.id] = ctCategories[i].items; });
    var catOf = {};
    bridgeCategories.forEach(function (c) { catOf[c.id] = c; });
    var targetOf = {};
    targets.forEach(function (t) { targetOf[t.id] = t; });
    // (a generator's lines: one to everything its category leads to - in
    // full where the category's line names it, lighter where it takes part
    // as one of the category's generators)
    function genLinks(catId) {
      var res = [];
      catLinks.filter(function (l) { return l.from === catId; }).forEach(function (l) {
        catItems[catId].forEach(function (it) {
          // (a generator's own text for this line, where there is one: its
          // inverse, towards the third attractor)
          var own = opts.perGen && opts.perGen[l.to] && opts.perGen[l.to][it.id];
          res.push({ gen: it.id, to: l.to, cat: l, how: own || l.how, own: !!own, direct: !!own || l.gens.indexOf(it.id) >= 0 });
        });
      });
      return res;
    }
    var genLink = function (g) { return '<a href="https://maxramsahoye.github.io/civilisationtheory/#' + g + '" target="_blank" rel="noopener">' + gens[g].title + '</a>'; };
    // the selection: one card in each column at most. A category shows its
    // generators, all of them selected; a generator narrows to itself; a
    // domain or attractor selects every generator leading to it; a
    // generator and what it leads to, the line between them. To begin with:
    // the top card of each column
    var state = { cat: bridgeCategories[0].id, gen: catItems[bridgeCategories[0].id][0].id, to: targets[0].id };
    var has = function (arr, x) { return arr.indexOf(x) >= 0; };
    function draw() {
      var cats = [state.cat], items = catItems[state.cat];
      var n = items.length, SPAN = Math.max(MIN_SPAN, (n - 1) * GP), PITCH = n > 1 ? Math.min(102, SPAN / (n - 1)) : 0;
      var cy = {}, gy = {}, ty = {};
      bridgeCategories.forEach(function (c, i) { cy[c.id] = TOP + i * SPAN / (bridgeCategories.length - 1); });
      items.forEach(function (it, i) { gy[it.id] = TOP + SPAN / 2 + (i - (n - 1) / 2) * PITCH; });
      targets.forEach(function (t, i) { ty[t.id] = TOP + (targets.length === 1 ? SPAN / 2 : i * SPAN / (targets.length - 1)); });
      var links = [];
      cats.forEach(function (c) { links = links.concat(genLinks(c)); });
      var heads = ['Categories', 'Generators', opts.heading].map(function (h, i) {
        var x = [AX - AW / 2, BX - BW / 2, CX + CW / 2][i];
        return '<text class="dg-small" x="' + x + '" y="' + (TOP - 64) + '" font-size="13"' + (i === 2 ? ' text-anchor="end"' : '') + '>' + h + '</text>';
      }).join('');
      // each chosen category joined to its generators
      var x1 = AX + AW / 2, x2 = BX - BW / 2, br = '';
      cats.forEach(function (c, k) {
        var xm = x1 + 22 + k * 8;
        catItems[c].forEach(function (it) {
          var xe = x2 + (it.parent ? 44 : 0);
          br += '<path class="dg-bracket" data-gen="' + it.id + '" d="M' + x1 + ',' + cy[c] + ' H' + xm + ' V' + gy[it.id] + ' H' + (xe - 1) + '"/>';
        });
      });
      var lines = links.map(function (l) {
        var e = hcurveSvg(l.gen + '--' + l.to, BX + BW / 2, gy[l.gen], CX - CW / 2, ty[l.to],
          plain(gens[l.gen].title) + ' to ' + plain(targetOf[l.to].label), { dashed: l.cat.dashed });
        return l.direct ? e : e.replace('class="dg-edge', 'class="dg-edge dg-indirect');
      }).join('');
      var catCards = bridgeCategories.map(function (c) {
        return boxSvg('cat:' + c.id, AX, cy[c.id], AW, AH, c.label, 17, 22)
          .replace('class="dg-node"', 'class="dg-node dg-cat' + (has(cats, c.id) ? ' is-chosen' : '') + '"');
      }).join('');
      var mids = items.map(function (it) {
        var sub = !!it.parent, w = sub ? BW - 44 : BW;
        var b = boxSvg(it.id, BX + (sub ? 22 : 0), gy[it.id], w, Math.min(BH, (PITCH || 100) - 14), it.title, 16, sub ? 26 : 30);
        return sub ? b.replace('class="dg-node"', 'class="dg-node dg-sub"') : b;
      }).join('');
      var ends = targets.map(function (t) {
        var b = boxSvg(t.id, CX, ty[t.id], CW, opts.tall ? CH + 14 : CH, t.label, 20, 26);
        if (t.sub) b = b.replace('</text></g>', '</text><text class="dg-small" x="' + CX + '" y="' + (ty[t.id] + 23) + '" font-size="11.5" text-anchor="middle">' + esc(plain(t.sub)) + '</text></g>')
          .replace(/(<text class="dg-label dg-serif"[^>]*y=")([\d.]+)/, function (m, a, y) { return a + (parseFloat(y) - 9); });
        return b;
      }).join('');
      var root = svg(fig, '0 0 1200 ' + (TOP + SPAN + 60), heads + '<g>' + br + '</g><g>' + lines + '</g><g>' + catCards + mids + ends + '</g>');
      var node = function (id) { return root.querySelector('.dg-node[data-id="' + id + '"]'); };
      var add = function (el, cls) { if (el) el.classList.add(cls); };
      // what is lit: the chosen generator (or, with none, every generator
      // of the category) filled in the accent, and the chosen domain or
      // attractor; the lines between them; what they lead to, outlined;
      // the rest faded back
      var G = state.gen, T = state.to;
      var lit = links.filter(function (l) { return (!G || l.gen === G) && (!T || l.to === T); });
      root.classList.toggle('dg-focus', !!(G || T));
      add(node('cat:' + state.cat), 'is-on');
      items.forEach(function (it) { if (!G || it.id === G) add(node(it.id), 'is-on'); });
      lit.forEach(function (l) {
        add(root.querySelector('.dg-edge[data-id="' + l.gen + '--' + l.to + '"]'), 'is-on');
        if (l.to !== T) add(node(l.to), 'is-near');
      });
      if (T) add(node(T), 'is-on');
      if (G) add(node(G), 'is-picked');
      if (T) add(node(T), 'is-picked');
      if (G && T) add(root.querySelector('.dg-edge[data-id="' + G + '--' + T + '"]'), 'is-picked');
      root.querySelectorAll('.dg-bracket').forEach(function (b) {
        var g = node(b.getAttribute('data-gen'));
        b.classList.toggle('is-on', !!(g && g.classList.contains('is-on')));
      });
      // the panel: the line, the generator, the domain or attractor, or the
      // category, whichever is the narrowest choice
      var through = function (l) {
        return '';
      };
      var cat = catOf[state.cat], html = '';
      // (what a card leads to as a table, where the diagram orders its
      // targets for reading: a row for each, its name and its text)
      var ordered = opts.order ? opts.order.map(function (k) { return targetOf[k]; }) : targets;
      var byOrder = function (arr) { return arr.slice().sort(function (a, b) { return ordered.indexOf(targetOf[a.to]) - ordered.indexOf(targetOf[b.to]); }); };
      var leadsTable = function (rows) {
        return '<div class="mx-scroll mx-leads"><table class="mx-table"><tbody>' + rows.map(function (r) {
          var t = targetOf[r.to];
          return '<tr><th scope="row">' + t.label + (t.sub ? ' <span>' + t.sub + '</span>' : '') + '</th><td>' + r.text + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      };
      if (G && T) {
        var gl = lit[0], others = gl.cat.gens.filter(function (g) { return g !== G; });
        html = '<p class="dg-eyebrow">' + cat.label + ' &middot; ' + (gl.cat.dashed ? opts.dashedEyebrow : opts.lineEyebrow) + '</p><h2>' + gens[G].title + ' → ' + targetOf[T].label + '</h2><p>' + gl.how + '</p>' +
          '';
      } else if (G) {
        var g = gens[G];
        html = '<p class="dg-eyebrow">' + cat.label + (g.parent ? ' &middot; ' + gens[g.parent].title : '') + ' &middot; generator</p><h2>' + g.title + '</h2><p>' + g.desc + '</p>' +
          '<h3 class="dg-eyebrow" style="margin-top:22px">' + opts.outHead + '</h3>' +
          (opts.order ? leadsTable(byOrder(lit).map(function (l) { return { to: l.to, text: l.how + through(l) }; }))
            : list(lit.map(function (l) { return '<strong>' + targetOf[l.to].label + ':</strong> ' + l.how + through(l); }))) +
          '<p class="dg-hint">Its entry in <a href="https://maxramsahoye.github.io/civilisationtheory/#' + G + '" target="_blank" rel="noopener">The Civilisational Map</a>.</p>';
      } else if (T) {
        var t = targetOf[T], cl = catLinks.filter(function (x) { return x.from === state.cat && x.to === T; })[0];
        var owns = lit.filter(function (l) { return l.own; });
        html = '<p class="dg-eyebrow">' + (t.sub || opts.eyebrow) + '</p><h2>' + t.label + '</h2>' + (t.desc ? '<p>' + t.desc + '</p>' : '') +
          '<h3 class="dg-eyebrow" style="margin-top:22px">' + opts.inHead + ' &middot; ' + cat.label + '</h3>' +
          (cl ? '<p>' + cl.how + '</p>' : '') +
          (owns.length && !opts.genTable && !opts.table ? '<h3 class="dg-eyebrow" style="margin-top:22px">' + (t.id === 'alignment' ? 'Each generator inverted' : 'Each generator') + '</h3>' + list(owns.map(function (l) { return '<strong>' + gens[l.gen].title + ':</strong> ' + l.how; }))
            : '');
      } else {
        html = '<p class="dg-eyebrow">Generative dynamics &middot; category</p><h2>' + cat.label + '</h2><p>' + cat.desc + '</p>' +
          '<h3 class="dg-eyebrow" style="margin-top:22px">' + opts.outHead + '</h3>' +
          (opts.order ? leadsTable(byOrder(catLinks.filter(function (l) { return l.from === state.cat; })).map(function (l) { return { to: l.to, text: l.how }; }))
            : list(catLinks.filter(function (l) { return l.from === state.cat; }).map(function (l) { return '<strong>' + targetOf[l.to].label + ':</strong> ' + l.how; })));
      }
      // (where the diagram has one: its matrix beneath, after the Matrices of
      // complexemergencemodel.systems - a row for each category, a column
      // for each of what they lead to; the chosen row and column marked)
      // (with a category or a domain chosen and no generator: a table of the
      // category's generators - across the domains, or in the chosen one)
      if (opts.genTable && !G) {
        var cols = T ? [targetOf[T]] : ordered;
        html += '<h3 class="dg-eyebrow" style="margin-top:88px">' + (T ? 'The ' + cat.label + ' generators &rarr; ' + targetOf[T].label : 'The ' + cat.label + ' generators and the problem complex') + '</h3>' +
          '<div class="mx-scroll"><table class="mx-table mx-matrix' + (T ? '' : ' mx-wide') + '"><thead><tr><th scope="col">Generator</th>' +
          cols.map(function (t) { return '<th scope="col"' + (t.id === T ? ' class="is-hl"' : '') + '>' + t.label + (t.sub ? '<span>' + t.sub + '</span>' : '') + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          items.map(function (it) {
            return '<tr><th scope="row">' + (it.parent ? '<small>' + gens[it.parent].title + '</small>' : '') + it.title + '</th>' +
              cols.map(function (t) {
                var l = links.filter(function (x) { return x.gen === it.id && x.to === t.id; })[0];
                return '<td' + (t.id === T ? ' class="is-hl"' : '') + '>' + (l ? l.how : '') + '</td>';
              }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      }
      if (opts.table) {
        // (a row for each generator, grouped by category: where the text is
        // the category's, one cell across its generators; where a generator
        // has its own - its inverse - a cell of its own)
        var own = function (t) { return opts.perGen && opts.perGen[t.id]; };
        var head = '<thead><tr><th scope="col">Generator</th>' +
          ordered.map(function (t) { return '<th scope="col"' + (t.id === T ? ' class="is-hl"' : '') + '>' + t.label + (t.sub ? '<span>' + t.sub + '</span>' : '') + '</th>'; }).join('') + '</tr></thead>';
        // (the chosen generator first, in a table of its own, highlighted)
        if (G) html += '<h3 class="dg-eyebrow" style="margin-top:88px">The selected generator</h3>' +
          '<div class="mx-scroll"><table class="mx-table mx-matrix mx-selected">' + head + '<tbody><tr class="is-hl"><th scope="row"><small>' + cat.label + '</small>' + gens[G].title + '</th>' +
          ordered.map(function (t) {
            var l = links.filter(function (x) { return x.gen === G && x.to === t.id; })[0];
            return '<td' + (t.id === T ? ' class="is-hl"' : '') + '>' + (l ? l.how : '') + '</td>';
          }).join('') + '</tr></tbody></table></div>';
        // (set apart: a rule across the page, then a heading of its own)
        html += '<hr class="dg-divider"><h2 class="dg-section-head">' + opts.table + '</h2>' +
          '<div class="mx-scroll"><table class="mx-table mx-matrix"><thead><tr><th scope="col">Generator</th>' +
          ordered.map(function (t) { return '<th scope="col"' + (t.id === T ? ' class="is-hl"' : '') + '>' + t.label + (t.sub ? '<span>' + t.sub + '</span>' : '') + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          // (the chosen category's generators first, the chosen generator
          // first among them)
          bridgeCategories.slice().sort(function (a, b) { return (b.id === state.cat) - (a.id === state.cat); }).map(function (c) {
            var inCat = c.id === state.cat;
            var its = catItems[c.id].slice().sort(function (a, b) { return inCat && G ? (b.id === G) - (a.id === G) : 0; });
            return its.map(function (it, j) {
              var hl = inCat && (!G || G === it.id);
              return '<tr class="' + (j === 0 ? 'mx-group' : '') + (hl ? ' is-hl' : '') + '"><th scope="row">' +
                (j === 0 ? '<small>' + c.label + '</small>' : '') + it.title + '</th>' +
                ordered.map(function (t) {
                  var cls = t.id === T ? ' class="is-hl"' : '';
                  if (own(t) && own(t)[it.id]) return '<td' + cls + '>' + own(t)[it.id] + '</td>';
                  if (j > 0) return '';
                  var l = catLinks.filter(function (x) { return x.from === c.id && x.to === t.id; })[0];
                  return '<td rowspan="' + its.length + '"' + cls + '>' + (l ? l.how + '<span class="mx-through">Through ' + l.gens.map(function (g) { return gens[g].title; }).join(', ') + '</span>' : '') + '</td>';
                }).join('') + '</tr>';
            }).join('');
          }).join('') + '</tbody></table></div>';
      }
      out.innerHTML = html +
        '';
      var clr = out.querySelector('.dg-clear');
      if (clr) clr.addEventListener('click', clear);
    }
    // (back to the category in full; Escape does the same)
    function clear() { state.gen = null; state.to = null; draw(); }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !view.hidden && (state.gen || state.to)) clear();
    });
    // (pointing at a card: its lines, for a moment, in the ink)
    fig.addEventListener('mouseover', function (e) {
      var n = e.target.closest('.dg-node');
      fig.querySelectorAll('.dg-edge.is-hover').forEach(function (x) { x.classList.remove('is-hover'); });
      if (!n) return;
      var id = n.getAttribute('data-id'), cat = id.indexOf('cat:') === 0 ? id.slice(4) : null;
      fig.querySelectorAll('.dg-edge').forEach(function (x) {
        var ab = x.getAttribute('data-id').split('--');
        if (ab[0] === id || ab[1] === id || (cat && catOfGen[ab[0]] === cat)) x.classList.add('is-hover');
      });
    });
    fig.addEventListener('mouseleave', function () { fig.querySelectorAll('.dg-edge.is-hover').forEach(function (x) { x.classList.remove('is-hover'); }); });
    function pick(el) {
      var id = el.getAttribute('data-id');
      if (id.indexOf('cat:') === 0) {
        var c = id.slice(4);
        if (c !== state.cat) state = { cat: c, gen: null, to: null };
        else { state.gen = null; state.to = null; }
      } else if (id.indexOf('--') >= 0) {
        var ab = id.split('--');
        if (state.gen === ab[0] && state.to === ab[1]) { state.gen = null; state.to = null; }
        else { state.gen = ab[0]; state.to = ab[1]; }
      } else if (gens[id]) state.gen = state.gen === id ? null : id;
      else if (targetOf[id]) state.to = state.to === id ? null : id;
      draw();
      var again = fig.querySelector('[data-id="' + id + '"]');
      if (again && el === document.activeElement) again.focus();
    }
    fig.addEventListener('click', function (e) {
      var el = e.target.closest('.dg-edge, .dg-node');
      if (el && fig.contains(el)) pick(el);
    });
    fig.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var el = e.target.closest('.dg-edge, .dg-node');
      if (!el) return;
      e.preventDefault();
      pick(el);
    });
    draw();
  }

  function generativeProblems() {
    if (typeof bridgeProblems === 'undefined') return;
    var ci = function (id) { return bridgeCategories.map(function (c) { return c.id; }).indexOf(id); };
    var di = function (id) { return bridgeDomains.map(function (d) { return d.id; }).indexOf(id); };
    var links = bridgeProblems.map(function (b) { return { from: b[0], to: b[1], how: b[2], gens: b[3].map(function (g) { return g[0]; }) }; })
      .sort(function (a, b) { return ci(a.from) - ci(b.from) || di(a.to) - di(b.to); });
    bridge('view-gd-pc', bridgeDomains, links, {
      heading: 'Problem Complex', eyebrow: 'Domain of the problem complex', outHead: 'The problems it generates', inHead: 'What generates it',
      order: bridgeDomains.map(function (d) { return d.id; }),
      genTable: true,
      perGen: (function () {
        var m = {};
        if (typeof bridgeProblemsByGen === 'undefined') return m;
        bridgeDomains.forEach(function (d, i) {
          m[d.id] = {};
          Object.keys(bridgeProblemsByGen).forEach(function (g) { m[d.id][g] = bridgeProblemsByGen[g][i]; });
        });
        return m;
      })(),
      targetWord: 'domain', lineEyebrow: 'how a generator produces a domain of crises' });
  }

  function generativeAttractors() {
    if (typeof bridgeAttractions === 'undefined') return;
    var links = [];
    bridgeCategories.forEach(function (c) {
      var a = bridgeAttractions[c.id], g = bridgeAttractionGens[c.id];
      links.push({ from: c.id, to: 'destruction', how: a.destruction, gens: g.destruction });
      links.push({ from: c.id, to: 'alignment', how: a.alignment, gens: g.alignment, dashed: true });
      links.push({ from: c.id, to: 'control', how: a.control, gens: g.control });
    });
    bridge('view-gd-as', bridgeAttractors, links, {
      heading: 'Attractor States', tall: true, outHead: 'Attractors', inHead: 'How the generative dynamics lead here',
      targetWord: 'attractor', lineEyebrow: 'how a generator drives towards an attractor',
      dashedEyebrow: 'the generator inverted: towards the third attractor', table: 'All Generators and Attractors',
      order: ['destruction', 'control', 'alignment'],
      perGen: { alignment: typeof bridgeInversions !== 'undefined' ? bridgeInversions : {},
        destruction: typeof bridgeDestruction !== 'undefined' ? bridgeDestruction : {},
        control: typeof bridgeControl !== 'undefined' ? bridgeControl : {} } });
  }

  // ---- III. the attractor states ----------------------------------------

  function attractorTrajectories() {
    var view = document.getElementById('view-trajectories');
    var sx = 500, sy = 720;
    var ends = [
      { id: 'attr-1', x: 80, y: 300, title: 'Decentralised Destruction', sub: 'The First Attractor' },
      { id: 'attr-3', x: 500, y: 130, title: 'Autopoietic Alignment', sub: 'The Third Attractor' },
      { id: 'attr-2', x: 920, y: 300, title: 'Centralised Control', sub: 'The Second Attractor' }
    ];
    var inner = ends.map(function (e) {
      return edgeSvg(e.id, sx, sy, e.x, e.y, [[0.5, 1], [1, 1]], e.sub + ': ' + e.title) +
        '<text class="dg-label" x="' + e.x + '" y="' + (e.y - 62) + '" font-size="27" text-anchor="middle">' + e.title + '</text>' +
        '<text class="dg-small" x="' + e.x + '" y="' + (e.y - 30) + '" font-size="15" text-anchor="middle">' + e.sub + '</text>';
    }).join('');
    inner += '<g class="dg-node" data-id="world-system" tabindex="0" role="button" aria-label="The World-System">' +
      '<circle class="dg-dot" cx="' + sx + '" cy="' + sy + '" r="13"/><circle cx="' + sx + '" cy="' + sy + '" r="36" fill="transparent"/>' +
      '<text class="dg-label" x="' + sx + '" y="' + (sy + 52) + '" font-size="24" text-anchor="middle">The World-System</text></g>';
    var root = svg(view.querySelector('.dg-figure'), '-120 40 1240 760', inner);
    var out = panel(view);
    var choose = selectable(root, function (id) {
      var d = attractorData[id];
      out.innerHTML = '<p class="dg-eyebrow">' + (id === 'world-system' ? 'The starting point' : 'Trajectory') + '</p><h2>' + d.title + '</h2><p>' + d.desc + '</p>' + list(d.points);
    });
    choose('world-system');
  }

  function attractorMatrix() {
    var view = document.getElementById('view-matrix');
    var cells = view.querySelectorAll('.dg-cell');
    var out = panel(view);
    function pick(cell) {
      cells.forEach(function (c) { c.setAttribute('aria-pressed', c === cell ? 'true' : 'false'); });
      var d = attrMatrixData[cell.getAttribute('data-id')];
      out.innerHTML = '<p class="dg-eyebrow">' + cell.querySelector('small').textContent + '</p><h2>' + d.title + '</h2><p>' + d.desc + '</p>' + list(d.points);
    }
    cells.forEach(function (c) { c.addEventListener('click', function () { pick(c); }); });
    pick(cells[0]);
  }

  function attractorInterconnections() {
    var view = document.getElementById('view-interconnections');
    var cx = 500, cy = 470, R = 340;
    var nodes = [
      { id: 'alignment', label: 'Protopia', full: 'Autopoietic Alignment', ang: -Math.PI / 2 },
      { id: 'control', label: 'Dystopias', full: 'Centralised Control', ang: Math.PI / 6 },
      { id: 'destruction', label: 'Catastrophes', full: 'Decentralised Destruction', ang: 5 * Math.PI / 6 }
    ];
    var byId = {};
    nodes.forEach(function (n) { n.x = cx + R * Math.cos(n.ang); n.y = cy + R * Math.sin(n.ang); byId[n.id] = n; });
    var inner = Object.keys(attrInterconnections).map(function (k) {
      var ab = k.split('-'), A = byId[ab[0]], B = byId[ab[1]];
      return edgeSvg(k, A.x, A.y, B.x, B.y, [[0.4, -1], [0.6, 1]], A.label + ' and ' + B.label);
    }).join('');
    inner += nodes.map(function (n) {
      var below = n.ang > 0;
      return '<g class="dg-node" data-id="' + n.id + '"><circle class="dg-dot" cx="' + n.x + '" cy="' + n.y + '" r="13"/>' +
        '<text class="dg-label" x="' + n.x + '" y="' + (n.y + (below ? 62 : -76)) + '" font-size="38" text-anchor="middle">' + n.label + '</text>' +
        '<text class="dg-small" x="' + n.x + '" y="' + (n.y + (below ? 96 : -36)) + '" font-size="20" text-anchor="middle">' + n.full + '</text></g>';
    }).join('');
    var root = svg(view.querySelector('.dg-figure'), '20 0 960 760', inner);
    root.querySelectorAll('.dg-node').forEach(function (n) { n.style.pointerEvents = 'none'; });
    var out = panel(view);
    var choose = selectable(root, function (id) {
      var ab = id.split('-'), A = byId[ab[0]], B = byId[ab[1]], x = attrInterconnections[id];
      out.innerHTML = '<p class="dg-eyebrow">Interaction</p><h2>' + A.label + ' ⇄ ' + B.label + '</h2>' +
        '<div class="dg-pair"><div><h3>' + A.label + ' → ' + B.label + '</h3>' + list(x.a1) + '</div>' +
        '<div><h3>' + B.label + ' → ' + A.label + '</h3>' + list(x.a2) + '</div></div>';
    });
    choose('destruction-control');
  }

  // ---- the page ---------------------------------------------------------

  // (the Decomposed and Dynamics pages draw only their own diagram)
  if (!document.getElementById('view-network')) {
    generativeDecomposed(); generativeProblems(); generativeAttractors();
    if (document.body.classList.contains('dynamics-page')) views();
    return;
  }
  problemComplex();
  problemDomains();
  generativeChains(); generativeVerticals(); generativeCategories();
  attractorTrajectories(); attractorMatrix(); attractorInterconnections();
  views();
})();
