# Global Harmony Allies website (joingha.com)

Static HTML/CSS site. No build step.

- `site/`: the public website (upload this folder when deploying)
  - `index.html`, `about.html`, `our-work.html`, `stories.html`, `join.html`
  - `assets/css/styles.css`, `assets/js/site.js` (mobile menu and "Copy email" button)
  - `assets/images/`: photos extracted from the GHA brochure, renamed by subject
- `source-materials/`: the original brochure PDF (not published)

## Preview locally

```
python -m http.server 8000 --directory site
```

Then open http://localhost:8000.

Contact links use plain `mailto:` links; no form backend is needed.
