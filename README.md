# themetacrisis

**The Metacrisis: as Problem Complex, Generative Dynamics and Attractor States** — a research article by Max Ramsahoye.

https://maxramsahoye.github.io/themetacrisis/

The site software is ported from [civilisationresearchparadigm](https://github.com/MaxRamsahoye/civilisationresearchparadigm). The article draws on [themetacrisisdefined](https://maxramsahoye.github.io/themetacrisisdefined/), [civilisationtheory](https://maxramsahoye.github.io/civilisationtheory/) (The Civilisational Map) and [complexemergencemodel.systems](https://maxramsahoye.github.io/complexemergencemodel.systems/).

- `index.html` — the article
- `pdf/` — the PDF viewer page; `The Metacrisis.pdf` is the download
- `diagrams/` — interactive diagrams of the three parts, adapted from [themetacrisismap](https://maxramsahoye.github.io/themetacrisismap/): rebuild the pages with `python3 tools/make-diagram-pages.py`, and their data with `python3 tools/make-diagrams-data.py path/to/themetacrisismap/index.html`
- `tools/make-favicon.py` — redraw the Penrose triangle favicons and link preview
- `tools/make-pdf.js` — rebuild the PDF after editing the article: `NODE_PATH=$(npm root -g) node tools/make-pdf.js`
- `tools/live-sync.py` — rebuild the article from a Live doc export
