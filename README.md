# Cahit Karahan

Bilingual, statically rendered portfolio. [English](https://theomgdev.github.io/) and [Türkçe](https://theomgdev.github.io/tr/). GitHub Pages serves the repository root. The playable Sancak game at /sancak/ comes from its own repository.

## Build and check

1. Run `node _build/build.mjs`. Commit the generated pages as well as the source.
2. When the résumé, homepage or history artwork changes, run `python _build/export.py`. This prints the same HTML CV to A4, preserving public links, and renders the 1200 × 630 social previews. It needs Python, Playwright and Chrome.
3. Start `python -m http.server 4173 --bind 127.0.0.1`. In another terminal run `python _build/check.py`. The optional argument is the site origin for a post-deployment check.
4. Review the two PDFs for page breaks. Check the hero, case studies and reduced-motion mode on a phone and desktop.

## Content

- `_build/build.mjs` contains layout, navigation, bilingual homepage, structured data and sitemap. Review the experience count when updating the profile.
- `_build/content.mjs` and `_build/projects.mjs` hold identity, project links, filters and project descriptions. Keep fork contributions attributed.
- `_build/early.mjs` lists earlier work, including projects with no public repository. `_build/journey.mjs` provides the illustrated project history. Keep URLs for milestones stable because the PDFs link to them. The Kentin Hikayeleri reader simulates offline access in memory with fictional examples.
- `_build/story.mjs` contains the résumé and service pages. `_build/example.mjs` and `assets/site.js` implement a local two-attempt JSON evaluation that sends no data to a model.
- `_build/odyssnet.mjs` and `_build/sancak.mjs` contain the detailed project stories. The neural network in `assets/core.js` is an illustrative browser simulation. The game comparison uses two screenshots.
- The contact links open email drafts. There is no form backend, analytics or credential requirement.

Leave `hermes/` and the Search Console ownership file in place.
