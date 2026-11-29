# rtn-e.github.io

Personal academic homepage, served by GitHub Pages at https://rtn-e.github.io.

Plain HTML/CSS/JS with no build step:

- `index.html`: all content. The three tabs (Home, Publications, CV) are `<section data-tab="…">` blocks.
- `style.css`: colors and fonts are set as variables at the top (light and dark).
- `script.js`: switches tabs from the URL hash (`#publications`, `#cv`, …).
- `assets/`: `photo.jpg` and `cv.pdf`.

To add a publication, copy an `<li class="pub">` block in `index.html`.

Preview locally:

```bash
python3 -m http.server 8765
```

then open http://localhost:8765.
