// node _build/build.mjs  ->  writes index.html, tr/index.html, 404.html, sitemap.xml, robots.txt
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { SITE, RESEARCH_FEATURE, RESEARCH, PAPERS, LIVE, TOOLS, OLDER, PATH, PRINCIPLES, STACK, T } from './content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p, s) => { mkdirSync(dirname(join(ROOT, p)), { recursive: true }); writeFileSync(join(ROOT, p), s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const vimg = (p) => `${p}?v=${ver(p.replace(/^\//, ''))}`;
const ver = (p) => createHash('sha1').update(readFileSync(join(ROOT, p))).digest('hex').slice(0, 8);
const V = { css: ver('assets/site.css'), js: ver('assets/site.js') };
const TODAY = new Date().toISOString().slice(0, 10);

const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 11.5l7-7M6 4.5h5.5V10"/></svg>';
export const MARK = '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none"><circle cx="16" cy="19" r="5.2" fill="#ff5a28"/><path d="M11.4 16.4C8.6 12.6 10.6 6.5 16 6.5s7.4 6.1 4.6 9.9" stroke="#ece6da" stroke-width="1.8" stroke-linecap="round"/><path d="M18.1 14.2l2.6 2.3 1-3.3" stroke="#ece6da" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';


const ART = {
  blocks: `<svg class="art" viewBox="0 0 320 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M24 22h56l6 5h14l6-5h70v20H24z"/><path class="e" d="M40 48h56l6 5h14l6-5h50v20H40z"/><path d="M40 74h56l6 5h14l6-5h30v20H40z"/><path d="M24 100h56l6 5h14l6-5h70" opacity=".5"/><path class="e draw" d="M206 92l14-10 12 6 14-22 12 8 14-30 12 10 16-26" stroke-width="1.6"/><circle class="e" cx="300" cy="28" r="3" fill="currentColor"/></svg>`,
  p2p: `<svg class="art" viewBox="0 0 320 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="30" y="18" width="52" height="88" rx="9"/><rect x="238" y="18" width="52" height="88" rx="9"/><path d="M44 46h10v10H44zM58 46h10v10H58zM44 60h10v10H44zM60 62h6v6h-6z"/><path d="M252 46h10v10h-10zM266 46h10v10h-10zM252 60h10v10h-10zM268 62h6v6h-6z"/><path id="arc" class="dash" d="M90 60C130 14 190 14 230 60"/><circle class="e" r="3.5" fill="currentColor"><animateMotion dur="2.6s" repeatCount="indefinite" path="M90 60C130 14 190 14 230 60"/></circle><circle r="3" fill="currentColor" opacity=".6"><animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="M90 60C130 14 190 14 230 60"/></circle><path d="M150 92h20" opacity=".4"/><text x="160" y="110" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity=".5">p2p</text></svg>`,
  map: `<svg class="art" viewBox="0 0 320 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1"><g opacity=".22"><path d="M0 30h320M0 60h320M0 90h320M40 0v120M100 0v120M160 0v120M220 0v120M280 0v120"/></g><path d="M20 104c40-10 60-40 110-44s70-30 100-46 60-6 90-10" opacity=".45"/><path class="e draw" d="M118 36l58-12 40 34-22 40-62 6-26-30z" stroke-width="1.6"/><g class="e" fill="currentColor"><circle cx="118" cy="36" r="2.6"/><circle cx="176" cy="24" r="2.6"/><circle cx="216" cy="58" r="2.6"/><circle cx="194" cy="98" r="2.6"/><circle cx="132" cy="104" r="2.6"/><circle cx="106" cy="74" r="2.6"/></g></svg>`,
};

function head(L, { title, description, path, noindex = false }) {
  const url = SITE.origin + path;
  const og = `${SITE.origin}/assets/og-${L.htmlLang}.png`;
  return `<!doctype html>
<html lang="${L.htmlLang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${url}">
${noindex ? '' : `<link rel="alternate" hreflang="en" href="${SITE.origin}/">
<link rel="alternate" hreflang="tr" href="${SITE.origin}/tr/">
<link rel="alternate" hreflang="x-default" href="${SITE.origin}/">`}
<meta name="author" content="${SITE.name}">
<link rel="me" href="${SITE.github}">
<meta name="theme-color" content="#0b0b0a">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(L.ogAlt)}">
<meta property="og:locale" content="${L.locale}">
<meta property="og:locale:alternate" content="${L.htmlLang === 'en' ? 'tr_TR' : 'en_US'}">
<meta property="profile:first_name" content="Cahit">
<meta property="profile:last_name" content="Karahan">
<meta property="profile:username" content="${SITE.handle}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/instrumentserif-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/intertight-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V.css}">`;
}

function jsonld(L) {
  const id = SITE.origin + '/#person';
  const graph = [
    {
      '@type': 'Person', '@id': id, name: SITE.name, givenName: 'Cahit', familyName: 'Karahan',
      alternateName: SITE.handle, url: SITE.origin + '/', image: `${SITE.origin}/assets/og-en.png`,
      jobTitle: 'Senior Full-Stack Engineer',
      worksFor: { '@type': 'Organization', name: 'Evlog Mimarlık' },
      description: T[L.htmlLang].description,
      email: 'mailto:' + SITE.email,
      nationality: { '@type': 'Country', name: 'Türkiye' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Necmettin Erbakan University', sameAs: 'https://www.erbakan.edu.tr/' },
      knowsAbout: ['Neural network architecture', 'Recurrent neural networks', 'Hebbian learning', 'Artificial life', 'PyTorch', 'CUDA', 'Large language models', 'Quantization', 'Full-stack web development', 'WordPress', 'WooCommerce', 'Google Ads', 'Unity', 'Game development'],
      knowsLanguage: ['tr', 'en'],
      sameAs: [SITE.github, SITE.linkedin],
    },
    { '@type': 'WebSite', '@id': SITE.origin + '/#website', url: SITE.origin + '/', name: SITE.name, inLanguage: ['en', 'tr'], publisher: { '@id': id } },
    { '@type': 'ProfilePage', '@id': SITE.origin + L.path + '#page', url: SITE.origin + L.path, name: L.title, inLanguage: L.htmlLang, isPartOf: { '@id': SITE.origin + '/#website' }, mainEntity: { '@id': id }, dateModified: TODAY },
    {
      '@type': 'SoftwareSourceCode', name: 'OdyssNet', codeRepository: RESEARCH_FEATURE.url, programmingLanguage: 'Python', license: 'https://opensource.org/licenses/MIT',
      description: 'Zero-hidden-layer neural networks that solve non-linear problems through temporal depth instead of spatial layers.', author: { '@id': id },
    },
    {
      '@type': 'WebApplication', name: 'Alien Life Engine', url: LIVE[0].url, applicationCategory: 'SimulationApplication', operatingSystem: 'Any (web browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: { '@id': id },
      description: 'A browser artificial-life simulation where organisms think with evolved recurrent brains that share half their state with their neighbours.',
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

function header(L, home = true) {
  const h = (id) => (home ? '' : L.path) + '#' + id;
  return `<a class="skip" href="#main">${L.skip}</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${L.path}" aria-label="${SITE.name}">${MARK}<span>Cahit Karahan</span><span class="h">@${SITE.handle}</span></a>
    <nav class="nav" aria-label="Primary">
      <a href="${h('research')}">${L.nav.research}</a><a href="${h('live')}">${L.nav.live}</a><a href="${h('tools')}">${L.nav.tools}</a><a href="${h('path')}">${L.nav.path}</a><a href="${h('principles')}">${L.nav.principles}</a><a href="${h('contact')}">${L.nav.contact}</a>
    </nav>
    <span class="tick" aria-hidden="true">t = <b id="tick">000000</b></span>
    <a class="lang" href="${L.switchHref}" hreflang="${L.switchLang}" lang="${L.switchLang}">${L.switchLabel}</a>
  </div>
</header>`;
}

let LC = 'en';
const lc = (s) => String(s).toLocaleLowerCase(LC);
const sec = (id, no, label, title, p) => `<div class="sh rv"><div class="no mono"><b>${no}</b> / ${lc(label)}</div><div><h2 id="${id}-h">${title}</h2>${p ? `<p>${p}</p>` : ''}</div></div>`;

function page(lang) {
  LC = lang;
  const L = T[lang];
  const F = RESEARCH_FEATURE;
  const fmtN = (n) => n.toLocaleString(lang);
  return `${head(L, { title: L.title, description: L.description, path: L.path })}
${jsonld(L)}
</head>
<body>
${header(L)}
<main id="main">
<section class="hero" aria-labelledby="name">
  <canvas id="core" role="img" aria-label="${esc(L.canvasLabel)}"></canvas>
  <div class="wrap">
    <div>
      <p class="eyebrow mono">${lc(L.eyebrow)}</p>
      <h1 id="name"><span class="ln"><span>Cahit</span></span> <span class="ln"><span>Karahan</span></span></h1>
      <p class="lead">${L.lead}</p>
      <p class="lead2">${L.lead2}</p>
      <div class="ctas">
        <a class="btn pri" href="#research">${L.cta1} ${ARROW}</a>
        <a class="btn" href="#contact">${L.cta2}</a>
      </div>
    </div>
    <p class="cap mono" aria-hidden="true"><b>${L.canvasCap}</b><br><span class="hint">↳ ${L.canvasHint}</span></p>
  </div>
</section>

<figure class="band"><blockquote class="sr"><p>${L.quote}</p></blockquote><figcaption class="sr">${L.quoteSrc}</figcaption><div class="run" aria-hidden="true">${(`<span>${L.quote}</span><span>${L.quoteSrc}</span>`).repeat(4)}</div></figure>

<section class="s" id="research" aria-labelledby="research-h">
  <div class="wrap">
    ${sec('research', '01', L.s1, L.s1h, L.s1p)}
    <article class="feature rv">
      <div>
        <div class="meta mono"><span>${F.lang}</span><span>${F.license}</span><span>v3.x</span></div>
        <h3>${F.name}</h3>
        <p>${L.featureP}</p>
        <a class="btn pri" href="${F.url}" rel="noopener">${L.featureCta} ${ARROW}</a>
      </div>
      <figure><img src="${vimg(F.img)}" width="${F.imgW}" height="${F.imgH}" alt="${esc(L.imgAltOdyss)}" loading="lazy" decoding="async"><figcaption class="mono">${L.imgCapOdyss}</figcaption></figure>
      <div class="stats">
        ${F.stats.map((x) => `<div class="stat"><div class="n" data-count="${x.n}">${fmtN(x.n)}</div><div class="k mono">${lc(x.k[lang])}</div><p>${x.v[lang]}</p></div>`).join('')}
      </div>
    </article>
    <div class="grid rv">
      ${RESEARCH.map((r) => `<article class="card"><div class="tg mono"><span>${lc(r.tag[lang])}</span>${ARROW}</div><h3>${r.name}</h3><p>${r.d[lang]}</p><a class="cover" href="${r.url}" rel="noopener"><span class="sr">${r.name} · GitHub</span></a></article>`).join('\n      ')}
    </div>
    <div class="papers rv">
      <div class="mono" style="color:var(--mute);padding-top:1.3rem">${lc(L.papers)}</div>
      <ol>${PAPERS.map((p) => `<li><a href="${p.url}" rel="noopener"><span class="pt">${p.name}</span><span class="pd mono">${lc(p.date[lang])}</span><span class="pp">${p.d[lang]}</span></a></li>`).join('')}</ol>
    </div>
  </div>
</section>

<section class="s" id="live" aria-labelledby="live-h">
  <div class="wrap">
    ${sec('live', '02', L.s2, L.s2h, L.s2p)}
    <div class="live">
      ${LIVE.map((x, i) => {
        const cls = x.big ? 'tile big' : (x.img ? 'tile' : 'tile small');
        const shot = x.img ? `<a class="shot" href="${x.url}" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${vimg(x.img)}" width="${x.imgW}" height="${x.imgH}" alt="" loading="lazy" decoding="async"></a>` : (x.art ? `<div class="artbox">${ART[x.art]}</div>` : '');
        return `<article class="${cls} rv">${shot}<div class="body"><div class="tg mono livedot">${lc(x.tag[lang])}</div><h3>${x.name}</h3><p>${x.d[lang]}</p><div class="acts"><a class="btn pri" href="${x.url}" rel="noopener">${L.open} ${ARROW}</a><a class="btn" href="${x.src}" rel="noopener">${L.source}</a></div></div></article>`;
      }).join('\n      ')}
    </div>
  </div>
</section>

<section class="s" id="tools" aria-labelledby="tools-h">
  <div class="wrap">
    ${sec('tools', '03', L.s3, L.s3h, '')}
    <div class="list rv">
      ${TOOLS.map((t) => `<a class="row" href="${t.url}" rel="noopener"><h3>${t.name}</h3><p>${t.d[lang]}</p>${ARROW}</a>`).join('\n      ')}
    </div>
    <div class="older rv"><span class="mono">${lc(L.older)}:</span>${OLDER.map((o) => `<a href="${o.url}" rel="noopener">${o.name}<small>${o.note}</small></a>`).join('')}</div>
  </div>
</section>

<section class="s" id="path" aria-labelledby="path-h">
  <div class="wrap">
    ${sec('path', '04', L.s4, L.s4h, L.s4p)}
    <div class="path">
      <div></div>
      <ol class="tl">${PATH.map((p) => `<li><span class="w mono">${lc(p.when[lang])}</span><span class="x">${p.what[lang]}</span></li>`).join('')}</ol>
    </div>
    <div class="stack rv">
      <div class="mono" style="color:var(--mute)">${lc(L.stack)}</div>
      <dl>${STACK.map((x) => `<div><dt class="mono">${lc(x.k[lang])}</dt><dd>${x.v}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<section class="s" id="principles" aria-labelledby="principles-h">
  <div class="wrap">
    ${sec('principles', '05', L.s6p, L.s6h, '')}
    <ol class="pr">${PRINCIPLES.map((p, i) => {
      const src = typeof p.src === 'string' ? p.src : p.src[lang];
      const cite = p.url ? `<a href="${p.url}" rel="noopener">${src}</a>` : src;
      return `<li class="rv"><span class="pn mono">0${i + 1}</span><blockquote><p>${p.q[lang]}</p><footer class="mono">— ${cite}</footer></blockquote></li>`;
    }).join('')}</ol>
  </div>
</section>

<section class="s contact" id="contact" aria-labelledby="contact-h">
  <div class="wrap">
    ${sec('contact', '06', L.s5, L.s5h, L.s5p)}
    <div class="rv">
      <a class="mail" href="mailto:${SITE.email}">${SITE.email}</a>
      <div class="socials">
        <a class="btn" href="${SITE.github}" rel="me noopener">GitHub ${ARROW}</a>
        <a class="btn" href="${SITE.linkedin}" rel="me noopener">LinkedIn ${ARROW}</a>
      </div>
    </div>
  </div>
</section>
</main>
<footer>
  <div class="wrap"><span>© ${new Date().getFullYear()} ${SITE.name}. ${L.foot}</span><a href="${SITE.repo}" rel="noopener">${L.footSrc}</a></div>
</footer>
<script src="/assets/site.js?v=${V.js}" defer></script>
</body>
</html>
`;
}

function notFound() {
  const L = T.en, R = T.tr;
  return `${head(L, { title: L.notFoundT, description: L.notFoundP, path: '/404.html', noindex: true })}
</head>
<body>
<main class="nf" id="main">
  <div>
    <p class="mono" style="color:var(--ember)">404 · h(t) → NaN</p>
    <h1>${L.notFoundH}</h1>
    <p>${L.notFoundP}<br><span lang="tr">${R.notFoundP}</span></p>
    <a class="btn pri" href="/">${L.notFoundCta} ${ARROW}</a>
    <a class="btn" href="/tr/" lang="tr">${R.notFoundCta}</a>
  </div>
</main>
</body>
</html>
`;
}

out('index.html', page('en'));
out('tr/index.html', page('tr'));
out('404.html', notFound());
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['/', '/tr/'].map((p) => `  <url>
    <loc>${SITE.origin}${p}</loc>
    <lastmod>${TODAY}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE.origin}/"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${SITE.origin}/tr/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}/"/>
  </url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *
Allow: /
Disallow: /hermes/

Sitemap: ${SITE.origin}/sitemap.xml
`);
out('site.webmanifest', JSON.stringify({ name: SITE.name, short_name: 'Cahit', start_url: '/', display: 'browser', background_color: '#0b0b0a', theme_color: '#0b0b0a', icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2) + '\n');
out('favicon.svg', MARK.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('aria-hidden="true" ', '').replace('fill="none">', 'fill="none"><rect width="32" height="32" rx="7" fill="#0b0b0a"/>'));
console.log('built', V);
