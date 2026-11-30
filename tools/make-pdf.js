#!/usr/bin/env node
// Render the article as The Metacrisis.pdf (named after the
// article, so that it saves under its title however the browser fetches it),
// the file the PDF icon on the Article page downloads.
//
// Usage (from the repository root): node tools/make-pdf.js
// Needs Playwright (NODE_PATH=$(npm root -g) where it is installed globally)
// and a Chromium (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chromium).
//
// The article's header and sections are lifted out of index.html into a
// plain document set for print: one column, the site's typefaces, no bands,
// buttons or menus, the site's name and page numbers in the margins. Run it again whenever the
// article changes (after each sync from the Live doc).
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'The Metacrisis.pdf');

const CSS = `
  @font-face { font-family: 'ET Bembo'; src: url('fonts/ETBembo-RomanOSF.woff2') format('woff2'); font-weight: 400; font-style: normal; }
  @font-face { font-family: 'ET Bembo'; src: url('fonts/ETBembo-SemiBoldOSF.woff2') format('woff2'); font-weight: 600; font-style: normal; }
  @font-face { font-family: 'ET Bembo'; src: url('fonts/et-book-bold-line-figures.woff') format('woff'); font-weight: 700; font-style: normal; }
  @font-face { font-family: 'ET Bembo'; src: url('fonts/ETBembo-DisplayItalic.woff2') format('woff2'); font-weight: 400; font-style: italic; }
  /* the site's name and page numbers in the page margins, in IBM Plex as
     on the site; on the first page its name in the top right corner too */
  /* (no side margins, so that the rules can run edge to edge: the text is
     set in by the body's own padding instead, and the margin type by its) */
  @page {
    size: A4;
    margin: 24mm 0 22mm;
    @bottom-left { content: 'themetacrisis'; padding-left: 24mm; font-family: 'IBM Plex Sans', sans-serif; font-size: 8pt; color: #dc143c; vertical-align: middle; }
    @bottom-right { content: counter(page); padding-right: 24mm; font-family: 'IBM Plex Sans', sans-serif; font-size: 8pt; color: #777; vertical-align: middle; }
  }
  @page :first {
    @top-right { content: 'The\\A Metacrisis'; white-space: pre; font-family: 'IBM Plex Sans', sans-serif; font-weight: 500; font-size: 10pt; line-height: 1.15; letter-spacing: 0.06em; text-transform: uppercase; text-align: right; vertical-align: bottom; padding-bottom: 2mm; padding-right: 24mm; color: #000; }
  }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; padding: 0 24mm; font-family: 'ET Bembo', Georgia, serif; font-size: 13.5pt; line-height: 1.42; color: #000; }
  a { color: #dc143c; text-decoration: none; }
  /* links into The Civilisational Map's entries read as the text around them */
  a[href*="/civilisationtheory/#"] { color: inherit; }
  .amp { font-style: normal; }
  /* the title on a page of its own, a little below the middle */
  .title-page { padding-top: 92mm; break-after: page; }
  /* set as on the site, in proportion: the author in grey IBM Plex, the
     title in Inter Bold (its second line the width of the text), the
     subtitle in semibold ET Bembo */
  .author { margin: 0 0 18pt; font-family: 'IBM Plex Sans', sans-serif; font-size: 10pt; color: #8c8c8c; }
  .author a { color: inherit; }
  h1 { margin: 0 0 14pt; font-family: 'Inter', sans-serif; font-weight: 700; letter-spacing: -0.02em; font-size: 29pt; line-height: 1.08; }
  h1 .title-line { display: block; white-space: nowrap; }
  .subtitle { margin: 0; font-weight: 600; font-size: 14.5pt; line-height: 1.3; }
  section { margin: 0 0 8pt; }
  section.divided { position: relative; margin-top: 22pt; padding-top: 22pt; }
  /* the Appendix on a band of its own, in the darker shade of the band colour */
  section#appendix { margin: 28pt -24mm 0; padding: 18pt 24mm 22pt; background: #840b24; color: #fbf6ec; break-before: page; }
  section#appendix a { color: inherit; }
  /* (the space above each part, without a dividing line) */
  section.divided > h2:first-child { margin-top: 0; }
  h2 { margin: 28pt 0 9pt; font-size: 20pt; font-weight: 600; line-height: 1.2; break-after: avoid; }
  /* the top-level headings (the parts) upright; the subheadings in ET Bembo's true italic */
  body > section > h2 { font-style: normal; font-weight: 400; -webkit-text-stroke: 0.45pt currentColor; }
  h3 { margin: 20pt 0 7pt; font-size: 15.5pt; font-weight: 400; font-style: italic; font-synthesis: none; -webkit-text-stroke: 0.3pt currentColor; break-after: avoid; }
  h4, h5 { margin: 16pt 0 5pt; font-size: 13.5pt; font-weight: 600; break-after: avoid; }
  /* within a frame, as on the site: a small IBM Plex label, then italic */
  h4 { margin: 18pt 0 7pt; font-family: 'IBM Plex Sans', sans-serif; font-size: 8.5pt; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; }
  h5 { margin: 14pt 0 4pt; font-size: 13.5pt; font-weight: 400; font-style: italic; }
  h4 + h5 { margin-top: 8pt; }
  strong, strong a { font-weight: 700; }
  p { margin: 0 0 9pt; orphans: 3; widows: 3; }
  /* the sections in the site's band (the Overview, Structure and Contents)
     together on a page of their own in its crimson, edge to edge,
     their text centred on the page */
  @page band { margin: 0; background: #a50e2d; @bottom-left { content: none; } @bottom-right { content: none; } }
  .band-page {
    page: band; break-before: page; break-inside: avoid;
    box-sizing: border-box; min-height: 296.5mm; margin: 0 -24mm; padding: 18mm 24mm;
    display: flex; flex-direction: column; justify-content: center;
    background: #a50e2d; color: #fbf6ec;
  }
  .band-page a { color: inherit; text-decoration: underline; text-underline-offset: 2pt; }
  /* a little smaller than the article's text, so that the Overview keeps to its page */
  .band-page { font-size: 10.5pt; line-height: 1.34; }
  .band-page h2 { font-size: 17pt; }
  .band-page section + section { margin-top: 20pt; }
  .band-page h2 { margin-top: 0; }
  .band-page p + h2 { margin-top: 14pt; }
  .band-page section > :last-child { margin-bottom: 0; }
  /* the darker band of the site (Structure): edge to edge across its page, in
     the darker shade of the crimson */
  .band-page section.band-alt { margin: 0 -24mm; padding: 11mm 24mm; background: #840b24; }
  /* first on its page, it runs up to the top edge: the top of the page, not
     a band across it, and what follows sits below it rather than centred */
  .band-page:has(> section.band-alt:first-child) { justify-content: flex-start; }
  .band-page > section.band-alt:first-child { margin-top: -24mm; padding-top: 30mm; padding-bottom: 20mm; }
  .band-page section.band-alt + section { margin-top: 16pt; }
  /* the article proper starts on a page of its own */
  .article-start { break-before: page; }
  .article-start > h2:first-child { margin-top: 0; }
  .overview-keywords { margin-top: 26pt; font-family: 'IBM Plex Sans', sans-serif; font-size: 9pt; letter-spacing: 0.02em; }
  ul { margin: 6pt 0 10pt; padding: 0; list-style: none; }
  li { margin: 0 0 4pt; padding-left: 1.3em; text-indent: -1.3em; }
  .live-list > li::before { content: '\\2014\\00a0\\00a0'; }
  .live-sub { margin: 4pt 0 0; }
  .live-sub li::before { content: '\\25CB\\00a0\\00a0'; font-size: 0.75em; vertical-align: 0.1em; }
  #contents .live-list:not(.live-sub) { font-family: 'IBM Plex Sans', sans-serif; font-size: 9pt; }
  /* the Contents in three columns, a group to each, as on the site */
  #contents .live-list:not(.live-sub) { columns: 3; column-gap: 8mm; }
  #contents .live-list:not(.live-sub) > li { break-inside: avoid; }
  #contents .live-sub { font-size: 7.5pt; }
  #contents li { margin-bottom: 2pt; }
  /* (as a grid: The Metacrisis Defined and The Problem Complex down the first
     column, Generative Dynamics and Attractor States in the second and third,
     the Conclusion in the space beneath them, from the second column) */
  #contents .live-list:not(.live-sub) { columns: auto; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 8mm; align-items: start; }
  #contents .live-list:not(.live-sub) > li:nth-child(1) { grid-column: 1; grid-row: 1; }
  #contents .live-list:not(.live-sub) > li:nth-child(2) { grid-column: 1; grid-row: 2; }
  #contents .live-list:not(.live-sub) > li:nth-child(3) { grid-column: 2; grid-row: 1; }
  #contents .live-list:not(.live-sub) > li:nth-child(4) { grid-column: 3; grid-row: 1; }
  #contents .live-list:not(.live-sub) > li:nth-child(5) { grid-column: 2 / 4; grid-row: 2; align-self: center; }
  hr { border: 0; border-top: 0.75pt solid #999; margin: 16pt 0; }
  /* See also lines in IBM Plex Sans */
  p.see-also { font-family: 'IBM Plex Sans', sans-serif; font-size: 10pt; }
  p.gen-sub { margin-left: 14pt; padding-left: 8pt; border-left: 0.75pt solid #ccc; }
  p.see-also-top { margin-bottom: 20pt; }
  p.see-also-end { margin-top: 8pt; margin-bottom: 0; }
  /* (the Generative Dynamics' generators set a little tighter, so that its closing See also keeps to the page before the next diagram) */
  #generative-dynamics p { margin-bottom: 7pt; }
  #generative-dynamics h4 { margin-top: 14pt; }
  /* numbered definitions (I, II): the numeral in the left margin */
  p.definition { position: relative; }
  p.definition::before { content: attr(data-num); position: absolute; top: 0.3em; right: calc(100% + 9pt); font-family: 'IBM Plex Sans', sans-serif; font-size: 8.5pt; font-weight: 500; letter-spacing: 0.08em; color: #dc143c; }
  /* quotations set in, with a rule down the left */
  blockquote { margin: 10pt 0 12pt; padding-left: 14pt; border-left: 1pt solid #000; font-size: 12pt; }
  blockquote p:last-child { margin-bottom: 0; }
  /* each embedded diagram on a page of its own, centred, its name beneath */
  @page diagram { margin: 0; background: #000; @bottom-left { content: none; } @bottom-right { content: none; } }
  .diagram-page { page: diagram; break-before: page; break-after: page; break-inside: avoid; box-sizing: border-box; height: 296.5mm; margin: 0 -24mm; padding: 18mm 24mm; background: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .diagram-page img { display: block; max-width: 100%; max-height: 228mm; object-fit: contain; }
  .diagram-page .diagram-caption { margin: 8mm 0 0; font-family: 'IBM Plex Sans', sans-serif; font-size: 8pt; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #9a9a9a; text-align: center; }
  section.divided:has(> .diagram-page:first-child) { margin-top: 0; padding-top: 0; }
  .diagram-page + h2 { margin-top: 0; }
  blockquote .quote-source { display: block; margin-top: 5pt; font-family: 'IBM Plex Sans', sans-serif; font-size: 8.5pt; color: #555; }
`;

(async () => {
  const exe = process.env.CHROMIUM || (process.env.PLAYWRIGHT_BROWSERS_PATH ? path.join(process.env.PLAYWRIGHT_BROWSERS_PATH, 'chromium') : undefined);
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  // each embedded diagram drawn on its own page (diagrams/?embed#...), in
  // the light theme, as an image at twice its size
  const shots = {};
  {
    const dp = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2 });
    await dp.goto('file://' + path.join(ROOT, 'index.html'), { waitUntil: 'domcontentloaded' });
    const slugs = await dp.evaluate(() => Array.from(document.querySelectorAll('.article-embed iframe')).map((f) => f.getAttribute('src').split('#')[1]));
    for (const slug of slugs) {
      await dp.goto('file://' + path.join(ROOT, 'diagrams', 'index.html') + '?embed#' + slug, { waitUntil: 'load' });
      await dp.evaluate(() => { document.documentElement.setAttribute('data-theme', 'dark'); return document.fonts.ready; });
      await dp.addStyleTag({ content: 'html, body, main, .dg-view, .dg-figure, .dg-panel { background: #000 !important; }' });
      await dp.waitForTimeout(800);
      const svg = await dp.evaluateHandle(() => Array.from(document.querySelectorAll('.dg-view:not([hidden]) .dg-figure svg')).find((v) => v.getBoundingClientRect().width > 0));
      const box = await svg.boundingBox();
      const pad = 16;
      const buf = await dp.screenshot({ clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + 2 * pad, height: box.height + 2 * pad }, fullPage: true });
      shots[slug] = 'data:image/png;base64,' + buf.toString('base64');
    }
    await dp.close();
  }
  const page = await browser.newPage();
  // read the article out of the page as it is written, before any script runs
  await page.goto('file://' + path.join(ROOT, 'index.html'), { waitUntil: 'domcontentloaded' });
  const parts = await page.evaluate((shots) => {
    const q = (s) => document.querySelector(s);
    const body = q('.article-body').cloneNode(true);
    body.querySelectorAll('.article-embed-figure').forEach((fig) => {
      const slug = fig.querySelector('iframe').getAttribute('src').split('#')[1];
      const div = document.createElement('div');
      div.className = 'diagram-page';
      if (shots[slug]) {
        const img = document.createElement('img');
        img.src = shots[slug];
        img.alt = fig.querySelector('figcaption').textContent.trim();
        div.appendChild(img);
      }
      const cap = document.createElement('p');
      cap.className = 'diagram-caption';
      cap.textContent = fig.querySelector('figcaption').textContent.trim();
      div.appendChild(cap);
      fig.replaceWith(div);
    });
    body.querySelectorAll('button, .sidenote, .sidenote-label').forEach((n) => n.remove());
    // headings lose their self-links, keeping their text
    body.querySelectorAll('.heading-link').forEach((a) => a.replaceWith(...a.childNodes));
    const sections = Array.from(body.children);
    // the sections in the Overview's band, kept together as the lead-in
    let n = 0;
    while (n < sections.length && (sections[n].id === 'overview' || sections[n].classList.contains('in-band'))) n++;
    const html = (els) => els.map((e) => e.outerHTML).join('\n');
    const title = q('.article-title').cloneNode(true);
    title.querySelectorAll('.heading-link').forEach((a) => a.replaceWith(...a.childNodes));
    return {
      author: q('.article-author').innerHTML,
      title: title.innerHTML,
      titleText: q('.article-title').textContent.replace(/\s+/g, ' ').trim(),
      subtitle: q('.article-subtitle').innerHTML,
      // the Overview and the sections after it in the band, on one page
      bandPages: n ? [html(sections.slice(0, n))] : [],
      rest: html(sections.slice(n)),
    };
  }, shots);
  const doc = '<!doctype html><html><head><meta charset="utf-8"><base href="file://' + ROOT + '/">' +
    '<title>' + parts.titleText + '</title>' +
    '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Inter:wght@700&display=swap" rel="stylesheet">' +
    '<style>' + CSS + '</style></head><body>' +
    '<div class="title-page"><p class="author">' + parts.author + '</p><h1>' + parts.title + '</h1><p class="subtitle">' + parts.subtitle + '</p></div>' +
    parts.bandPages.map((h) => '<div class="band-page">' + h + '</div>').join('') +
    parts.rest.replace('<section', '<section class="article-start"') + '</body></html>';
  await page.setContent(doc, { waitUntil: 'load', timeout: 20000 }).catch(() => page.setContent(doc, { waitUntil: 'domcontentloaded' }));
  // the margins' type is not in the page itself, so load it by name
  await page.evaluate(() => Promise.all(['400 8pt "IBM Plex Sans"', '500 10pt "IBM Plex Sans"', '700 29pt "Inter"'].map((f) => document.fonts.load(f))).then(() => document.fonts.ready));
  await page.pdf({
    path: OUT,
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
  });
  await browser.close();
  console.log('Wrote ' + path.relative(ROOT, OUT));
})().catch((e) => { console.error(e); process.exit(1); });
