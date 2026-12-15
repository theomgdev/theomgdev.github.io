# theomgdev.github.io

Source of [theomgdev.github.io](https://theomgdev.github.io/), in English at `/` and Turkish at `/tr/`.

[Sancak](https://theomgdev.github.io/projects/sancak/) has a project page in English and [Turkish](https://theomgdev.github.io/tr/projeler/sancak/). Copy lives in `_build/sancak.mjs`. The separate game repository serves the playable version at `/sancak/`.

No framework. Copy lives in `_build/content.mjs`; `node _build/build.mjs` writes `index.html`, `tr/index.html`, `404.html`, `sitemap.xml`, `robots.txt` and the manifest. Commit the output; Pages serves the repo root.

The hero is a real recurrent network (`assets/site.js`): 56 neurons, one sparse weight matrix, tanh with a step-wise RMS norm and a Hebbian trace per edge. The cursor is its input.

The look is a cyanotype; `_build/DESIGN.md` says what that means and what not to bring back.

`hermes/` and the Search Console file are unrelated to the portfolio and stay as they are. The previous site is on the `legacy-site` branch.
