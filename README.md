# Cahit Karahan · Engineering portfolio

[![Cahit Karahan, senior full-stack engineer and AI researcher](assets/og-en.png)](https://cahitkarahan.com/)

[English](https://cahitkarahan.com/) · [Türkçe](https://cahitkarahan.com/tr/) · [Project rescue](https://cahitkarahan.com/project-rescue/) · [Résumé](https://cahitkarahan.com/cv/)

I started coding at 12 to make a game. This site traces the projects that followed, from offline Android apps to AI agents and procedural worlds.

For projects and collaborations, email [cahit@cahitkarahan.com](mailto:cahit@cahitkarahan.com).

| Try it in your browser | Inspect the implementation |
| --- | --- |
| [Browse live demos](https://cahitkarahan.com/demos/) · [Canlı demolar](https://cahitkarahan.com/tr/demolar/) | [Bilingual demo gallery](./_build/demos.mjs) |
| [Test a model’s second attempt](https://cahitkarahan.com/ai-engineering/) | [Local JSON evaluation](./_build/example.mjs) |
| [Compare a game world at noon and dusk](https://cahitkarahan.com/projects/sancak/) | [Sancak case study](./_build/sancak.mjs) |
| [Explore the neural network experiments](https://cahitkarahan.com/lab/) | [Charts and experiment notes](./_build/lab.mjs) |

GitHub Pages serves the statically rendered English and Turkish pages from the repository root. The [playable game](https://sancak.cahitkarahan.com/) lives in [its own repository](https://github.com/theomgdev/sancak).

## Build and check

1. Run `node _build/build.mjs`. Commit the generated pages as well as the source.
2. When the résumé, homepage or history artwork changes, run `python _build/export.py`. This prints the same HTML CV to A4, preserving public links, and renders the 1200 × 630 social previews. It needs Python, Playwright and Chrome.
3. Start `python -m http.server 4173 --bind 127.0.0.1`. In another terminal run `python _build/check.py`. The optional argument is the site origin for a post-deployment check.
4. Review the two PDFs for page breaks. Check the hero, case studies and reduced-motion mode on a phone and desktop.

## Content

- For each new live project, add a starting point in both languages in `_build/demos.mjs`. Use signed-out 1280 × 720 screenshots in `assets/img/demos/`. Keep the product's own appearance as described in [the design guide](./_build/DESIGN.md). After building, run `python _build/export.py --demos-only` to refresh just the gallery previews.

- `_build/build.mjs` contains layout, navigation, bilingual homepage, structured data and sitemap. Review the experience count when updating the profile.
- Submit [the portfolio sitemap](https://cahitkarahan.com/sitemap.xml) and [the project sitemap index](https://cahitkarahan.com/sitemap-projects.xml) in Search Console. Map each repository to its subdomain in _build/domains.mjs. Add its repository name to `managed` once it publishes its own sitemap. Otherwise its landing page appears in `sitemap-demos.xml`. Update `modified` only for substantial changes to both translations. Omit uncertain dates.
- The same build generates `/llms.txt`, a short Markdown directory linking to the public pages and primary sources. Keep both language lists aligned with the sitemap. Service descriptions, questions and examples live in `_build/story.mjs`. Link to stable evidence when changing an example.
- The wildcard crawl policy covers search crawlers without overriding the exclusion for `/hermes/`. The checks compare the served sitemap and directory, verify the crawl rules and read both service pages in both languages with JavaScript off. These checks verify accessibility, not inclusion in search results.
- `_build/content.mjs` and `_build/projects.mjs` hold identity, project links, filters and project descriptions. Keep fork contributions attributed.
- `_build/early.mjs` lists earlier work, including projects with no public repository. `_build/journey.mjs` provides the illustrated project history. Keep URLs for milestones stable because the PDFs link to them. The Kentin Hikayeleri reader simulates offline access in memory with fictional examples.
- `_build/studio.mjs` holds public model links, original CGTrader previews and the WooCommerce stock display reconstruction. The sample stock labels are fictional. R10 ratings include several kinds of trades.
- `_build/lab.mjs` lists work in progress and builds the Retiarius charts from `assets/retiarius.csv`. The file contains only MNIST results for three damage levels, ten seeds and no test-time adaptation. For each condition, rank the ten ratios of damaged to clean accuracy, discard the highest and lowest two, then average the remaining six. Keep private code and project correspondence out of this repository.
- `_build/story.mjs` contains the résumé and service pages. `_build/example.mjs` and `assets/site.js` implement a local two-attempt JSON evaluation that sends no data to a model.
- `_build/odyssnet.mjs` and `_build/sancak.mjs` contain the detailed project stories. The neural network in `assets/core.js` is an illustrative browser simulation. The game comparison uses two screenshots.
- The contact links open email drafts. There is no form backend, analytics or credential requirement.

Leave `hermes/` and the Search Console ownership file in place.
