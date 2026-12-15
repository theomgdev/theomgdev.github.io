// node _build/build.mjs  ->  writes index.html, tr/index.html, odyssnet/, tr/odyssnet/, 404.html, sitemap.xml, robots.txt
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gameURL, gameRepo, paths, gameCopy } from './sancak.mjs';
import { ODYSS, ODYSS_CODE } from './odyssnet.mjs';
import { SITE, RESEARCH_FEATURE, RESEARCH, PAPERS, LIVE, TOOLS, OLDER, PATH, PRINCIPLES, STACK, T } from './content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p, s) => { mkdirSync(dirname(join(ROOT, p)), { recursive: true }); writeFileSync(join(ROOT, p), s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const vimg = (p) => `${p}?v=${ver(p.replace(/^\//, ''))}`;
const ver = (p) => createHash('sha1').update(readFileSync(join(ROOT, p))).digest('hex').slice(0, 8);
const V = { css: ver('assets/site.css'), js: ver('assets/site.js') };
const TODAY = new Date().toISOString().slice(0, 10);

const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 11.5l7-7M6 4.5h5.5V10"/></svg>';
// The mark: an eight-pointed Seljuk star, the {8/3} star polygon. Drawn as one unbroken loop through
// eight nodes, so it is also the smallest picture of recurrence: state goes round and comes back changed.
export const STAR = 'M20.44 5.28L20.44 26.72L5.28 11.56L26.72 11.56L11.56 26.72L11.56 5.28L26.72 20.44L5.28 20.44Z';
const NODES = [[20.44,5.28],[26.72,11.56],[26.72,20.44],[20.44,26.72],[11.56,26.72],[5.28,20.44],[5.28,11.56],[11.56,5.28]];
export const markBody = (c = 'currentColor') => `<path d="${STAR}" stroke="${c}" stroke-width="1.35" stroke-linejoin="round"/><g fill="${c}">${NODES.slice(1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.45"/>`).join('')}<circle cx="20.44" cy="5.28" r="2.55"/></g>`;
export const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true" fill="none">${markBody()}<circle class="mk-run" r="1.9" fill="currentColor"/></svg>`;


const ART = {
  blocks: `<svg class="art" viewBox="0 0 320 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M24 22h56l6 5h14l6-5h70v20H24z"/><path class="e" d="M40 48h56l6 5h14l6-5h50v20H40z"/><path d="M40 74h56l6 5h14l6-5h30v20H40z"/><path d="M24 100h56l6 5h14l6-5h70" opacity=".5"/><path class="e draw" d="M206 92l14-10 12 6 14-22 12 8 14-30 12 10 16-26" stroke-width="1.6"/><circle class="e" cx="300" cy="28" r="3" fill="currentColor"/></svg>`,
  p2p: `<svg class="art" viewBox="0 0 320 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="30" y="18" width="52" height="88" rx="9"/><rect x="238" y="18" width="52" height="88" rx="9"/><path d="M44 46h10v10H44zM58 46h10v10H58zM44 60h10v10H44zM60 62h6v6h-6z"/><path d="M252 46h10v10h-10zM266 46h10v10h-10zM252 60h10v10h-10zM268 62h6v6h-6z"/><path id="arc" class="dash" d="M90 60C130 14 190 14 230 60"/><circle class="e" r="3.5" fill="currentColor"><animateMotion dur="2.6s" repeatCount="indefinite" path="M90 60C130 14 190 14 230 60"/></circle><circle r="3" fill="currentColor" opacity=".6"><animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="M90 60C130 14 190 14 230 60"/></circle><path d="M150 92h20" opacity=".4"/><text x="160" y="110" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" fill="currentColor" stroke="none" opacity=".5">p2p</text></svg>`,
  map: `<svg class="art" viewBox="0 0 320 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1"><g opacity=".22"><path d="M0 30h320M0 60h320M0 90h320M40 0v120M100 0v120M160 0v120M220 0v120M280 0v120"/></g><path d="M20 104c40-10 60-40 110-44s70-30 100-46 60-6 90-10" opacity=".45"/><path class="e draw" d="M118 36l58-12 40 34-22 40-62 6-26-30z" stroke-width="1.6"/><g class="e" fill="currentColor"><circle cx="118" cy="36" r="2.6"/><circle cx="176" cy="24" r="2.6"/><circle cx="216" cy="58" r="2.6"/><circle cx="194" cy="98" r="2.6"/><circle cx="132" cy="104" r="2.6"/><circle cx="106" cy="74" r="2.6"/></g></svg>`,
};


// The brushed edge of a cyanotype: emulsion stops where the brush ran out, with a few bristle streaks past it.
function edge() {
  let sd = 20251211; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const W = 1600, ph = [r() * 6.28, r() * 6.28, r() * 6.28, r() * 6.28];
  const yAt = (x) => 46 + 11 * Math.sin(x / 290 + ph[0]) + 6 * Math.sin(x / 113 + ph[1]) + 3.2 * Math.sin(x / 37 + ph[2]) + 1.6 * Math.sin(x / 9 + ph[3]);
  let d = 'M0 120V' + yAt(0).toFixed(1);
  for (let x = 6; x <= W; x += 6) d += `L${x} ${(yAt(x) + (r() - .5) * 2.4).toFixed(1)}`;
  d += `V120Z`;
  let st = '';
  for (let k = 0; k < 34; k++) {
    const x = r() * (W - 60), y0 = yAt(x) + 1 + r() * 3, len = 30 + r() * (r() < .25 ? 260 : 90), w = .5 + r() * 1.8, drop = (r() - .3) * 6;
    st += `<path class="st" opacity="${(.35 + r() * .55).toFixed(2)}" d="M${x.toFixed(1)} ${(y0 - w).toFixed(1)}Q${(x + len * .5).toFixed(1)} ${(y0 + drop * .4 - w * .6).toFixed(1)} ${(x + len).toFixed(1)} ${(y0 + drop).toFixed(1)}Q${(x + len * .5).toFixed(1)} ${(y0 + drop * .4 + w * .6).toFixed(1)} ${x.toFixed(1)} ${(y0 + w).toFixed(1)}Z"/>`;
  }
  for (let k = 0; k < 40; k++) { const x = r() * W, y = yAt(x) + 6 + r() * 40; st += `<circle class="st" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.4 + r() * 1.3).toFixed(2)}" opacity="${(.25 + r() * .5).toFixed(2)}"/>`; }
  return `<svg class="edge" viewBox="0 0 ${W} 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="${d}" fill="currentColor"/>${st}</svg>`;
}

function head(L, { title, description, path, noindex = false, alt = { en: '/', tr: '/tr/' }, ogType = 'profile', gameImage = false }) {
  const url = SITE.origin + path;
  const og = gameImage ? SITE.origin + '/assets/img/sancak/river.jpg' : `${SITE.origin}/assets/og-${L.htmlLang}.png`;
  return `<!doctype html>
<html lang="${L.htmlLang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${url}">
${noindex ? '' : `<link rel="alternate" hreflang="en" href="${SITE.origin}${alt.en}">
<link rel="alternate" hreflang="tr" href="${SITE.origin}${alt.tr}">
<link rel="alternate" hreflang="x-default" href="${SITE.origin}${alt.en}">`}
<meta name="author" content="${SITE.name}">
<link rel="me" href="${SITE.github}">
<meta name="theme-color" content="#0d2a4e">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="${gameImage ? 1600 : 1200}">
<meta property="og:image:height" content="${gameImage ? 900 : 630}">
<meta property="og:image:alt" content="${esc(gameImage ? gameCopy[L.htmlLang].river : L.ogAlt)}">
<meta property="og:locale" content="${L.locale}">
<meta property="og:locale:alternate" content="${L.htmlLang === 'en' ? 'tr_TR' : 'en_US'}">
${ogType === 'profile' ? `<meta property="profile:first_name" content="Cahit">
<meta property="profile:last_name" content="Karahan">
<meta property="profile:username" content="${SITE.handle}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/monasans-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/literata-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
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
    {
      '@type': 'VideoGame', '@id': gameURL+'#game', name:'Sancak', url:gameURL,
      author:{'@id':id}, inLanguage:['tr','en'], description:gameCopy[L.htmlLang].card,
      mainEntityOfPage:SITE.origin+paths[L.htmlLang], image:SITE.origin+'/assets/img/sancak/river.jpg'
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

function header(L, home = true, sw = L.switchHref) {
  const h = (id) => (home ? '' : L.path) + '#' + id;
  return `<a class="skip" href="#main">${L.skip}</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${L.path}" aria-label="${SITE.name}">${MARK}<span>Cahit Karahan</span><span class="h">@${SITE.handle}</span></a>
    <nav class="nav" aria-label="Primary">
      <a href="${h('research')}">${L.nav.research}</a><a href="${h('live')}">${L.nav.live}</a><a href="${h('tools')}">${L.nav.tools}</a><a href="${h('path')}">${L.nav.path}</a><a href="${h('principles')}">${L.nav.principles}</a><a href="${h('contact')}">${L.nav.contact}</a>
    </nav>
${home ? '    <span class="tick" aria-hidden="true">t = <b id="tick">000000</b></span>' : ''}
    <a class="lang" href="${sw}" hreflang="${L.switchLang}" lang="${L.switchLang}">${L.switchLabel}</a>
  </div>
</header>`;
}

let LC = 'en';
const lc = (s) => String(s);   // sentence case as written; no lower-cased label chrome
const sec = (id, no, label, title, p) => `<div class="sh"><p class="sl">${cap1(label)}</p><div><h2 id="${id}-h">${title}</h2>${p ? `<p>${p}</p>` : ''}</div></div>`;
const cap1 = (s) => s.charAt(0).toLocaleUpperCase(LC) + s.slice(1);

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
      <p class="eyebrow">${L.eyebrow}</p>
      <h1 id="name"><span class="ln"><span>Cahit</span></span> <span class="ln"><span>Karahan</span></span></h1>
      <p class="lead">${L.lead}</p>
      <p class="lead2">${L.lead2}</p>
      <div class="ctas">
        <a class="btn pri" href="#research">${L.cta1}</a>
        <a class="btn" href="${paths[lang]}">Sancak ${ARROW}</a>
        <a class="btn" href="#contact">${L.cta2}</a>
      </div>
    </div>
    <p class="cap" aria-hidden="true"><b>${L.canvasCap}</b><br>${L.canvasHint}</p>
  </div>
  ${edge()}
</section>

<div class="wrap"><figure class="band"><blockquote><p>“${L.quote}”</p></blockquote><figcaption>${cap1(L.quoteSrc)}</figcaption></figure></div>

<section class="s" id="research" aria-labelledby="research-h">
  <div class="wrap">
    ${sec('research', '01', L.s1, L.s1h, L.s1p)}
    <article class="feature">
      <div>
        <div class="meta"><span>${F.lang}</span><span>${F.license}</span><span>v3.x</span></div>
        <h3>${F.name}</h3>
        <p>${L.featureP}</p>
        <div class="ctas"><a class="btn pri" href="${ODYSS[lang].path}">${L.featureMore}</a><a class="btn" href="${F.url}" rel="noopener"><span class="sr">OdyssNet · </span>GitHub</a></div>
      </div>
      <figure><span class="cy"><img src="${vimg(F.img)}" width="${F.imgW}" height="${F.imgH}" alt="${esc(L.imgAltOdyss)}" loading="lazy" decoding="async"></span><figcaption>${L.imgCapOdyss}</figcaption></figure>
      <div class="stats">
        ${F.stats.map((x) => `<div class="stat"><div class="n">${fmtN(x.n)}</div><div class="k">${cap1(x.k[lang])}</div><p>${x.v[lang]}</p></div>`).join('')}
      </div>
    </article>
    <ul class="idx">
      ${RESEARCH.map((r) => `<li><a href="${r.url}" rel="noopener"><h3><span class="nm">${r.name}</span><small>${r.tag[lang]}</small></h3><p>${r.d[lang]}</p><span class="sr"> · GitHub</span></a></li>`).join('\n      ')}
    </ul>
    <div class="papers">
      <div class="lbl">${L.papers}</div>
      <ol>${PAPERS.map((p) => `<li><a href="${p.url}" rel="noopener"><span class="pt">${p.name}</span><span class="pd">${p.date[lang]}</span><span class="pp">${p.d[lang]}</span></a></li>`).join('')}</ol>
    </div>
  </div>
</section>

<section class="s" id="live" aria-labelledby="live-h">
  <div class="wrap">
    ${sec('live', '02', L.s2, L.s2h, L.s2p)}
    <div class="live">
      ${gameFeature(lang)}
      ${LIVE.map((x, i) => {
        const cls = x.big ? 'tile big' : (x.img ? 'tile' : 'tile small');
        const shot = x.img ? `<a class="shot cy" href="${x.url}" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${vimg(x.img)}" width="${x.imgW}" height="${x.imgH}" alt="" loading="lazy" decoding="async"></a>` : (x.art ? `<div class="artbox print">${ART[x.art]}</div>` : '');
        return `<article class="${cls} rv">${shot}<div class="body"><div class="tg livedot">${x.tag[lang]}</div><h3>${x.name}</h3><p>${x.d[lang]}</p><div class="acts"><a class="btn pri" href="${x.url}" rel="noopener">${lang==='tr'?`<span class="sr">${x.name}: </span>${L.open}`:`${L.open}<span class="sr"> ${x.name}</span>`} ${ARROW}</a><a class="btn" href="${x.src}" rel="noopener">${lang==='tr'?`<span class="sr">${x.name}: </span>${L.source}`:`${L.source}<span class="sr"> ${x.name}</span>`}</a></div></div></article>`;
      }).join('\n      ')}
    </div>
  </div>
</section>

<section class="s" id="tools" aria-labelledby="tools-h">
  <div class="wrap">
    ${sec('tools', '03', L.s3, L.s3h, '')}
    <div class="list">
      ${TOOLS.map((t) => `<a class="row" href="${t.url}" rel="noopener"><h3>${t.name}</h3><p>${t.d[lang]}</p></a>`).join('\n      ')}
    </div>
    <div class="older"><span>${L.older}:</span>${OLDER.map((o) => `<a href="${o.url}" rel="noopener">${o.name}<small>${o.note}</small></a>`).join('')}</div>
  </div>
</section>

<section class="s" id="path" aria-labelledby="path-h">
  <div class="wrap">
    ${sec('path', '04', L.s4, L.s4h, L.s4p)}
    <div class="path">
      <div></div>
      <ol class="tl">${PATH.map((p) => `<li><span class="w">${p.when[lang]}</span><span class="x">${p.what[lang]}</span></li>`).join('')}</ol>
    </div>
    <div class="stack">
      <div class="lbl">${L.stack}</div>
      <dl>${STACK.map((x) => `<div><dt>${x.k[lang]}</dt><dd>${x.v}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<section class="s" id="principles" aria-labelledby="principles-h">
  <div class="wrap">
    ${sec('principles', '05', L.s6p, L.s6h, '')}
    <ol class="pr">${PRINCIPLES.map((p, i) => {
      const src = typeof p.src === 'string' ? p.src : p.src[lang];
      const cite = p.url ? `<a href="${p.url}" rel="noopener">${src}</a>` : src;
      return `<li><blockquote><p>${p.q[lang]}</p><footer>${cite}</footer></blockquote></li>`;
    }).join('')}</ol>
  </div>
</section>

<section class="s contact" id="contact" aria-labelledby="contact-h">
  <div class="wrap">
    ${sec('contact', '06', L.s5, L.s5h, L.s5p)}
    <div class="reach">
      <a class="mail" href="mailto:${SITE.email}">${SITE.email.replace('@', '<wbr>@')}</a>
      <div class="socials">
        <a class="btn" href="${SITE.github}" rel="me noopener">GitHub</a>
        <a class="btn" href="${SITE.linkedin}" rel="me noopener">LinkedIn</a>
      </div>
    </div>
  </div>
</section>
</main>
<footer class="site">
  <div class="wrap"><span>© ${new Date().getFullYear()} ${SITE.name}. ${L.foot}</span><a href="${SITE.repo}" rel="noopener">${L.footSrc}</a></div>
</footer>
<script src="/assets/site.js?v=${V.js}" defer></script>
</body>
</html>
`;
}

function depthFig(O) {
  const layer = (x, y, w, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="6" class="${c}"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle">${t}</text>`;
  const box = (x, y, i) => `<g transform="translate(${x},${y})"><rect x="0" y="0" width="56" height="56" rx="8" class="ly w"/><text x="28" y="33" text-anchor="middle">W</text><text x="28" y="83" text-anchor="middle" class="tt">t${i + 1}</text>${i < 3 ? `<path d="M58 28h${x === 28 + i * 76 ? 16 : 18}" class="ar"/>` : ''}</g>`;
  // wide: side by side
  const L = [0, 1, 2, 3].map((i) => layer(40, 40 + i * 44, 150, 'ly l' + i, 'W' + (i + 1))).join('');
  const T = [0, 1, 2, 3].map((i) => box(300 + i * 78, 95, i)).join('');
  // tall, for phones: stacked, so the labels stay a readable size
  const Lt = [0, 1, 2, 3].map((i) => layer(70, 44 + i * 40, 200, 'ly l' + i, 'W' + (i + 1))).join('');
  const Tt = [0, 1, 2, 3].map((i) => box(28 + i * 76, 332, i)).join('');
  return `<figure class="depth print" role="img" aria-label="${esc(O.figAlt)}"><svg class="wide" viewBox="0 0 640 250" aria-hidden="true">
  <text x="115" y="22" text-anchor="middle" class="hd">${O.figSpatial}</text>${L}<text x="115" y="232" text-anchor="middle" class="tt">${O.figSpatialSub}</text>
  <path d="M245 30v190" class="div"/>
  <text x="446" y="22" text-anchor="middle" class="hd">${O.figTemporal}</text>${T}<path d="M328 90c0-34 236-34 236 0" class="ar loop"/><text x="446" y="232" text-anchor="middle" class="tt">${O.figTemporalSub}</text>
</svg><svg class="tall" viewBox="0 0 340 464" aria-hidden="true">
  <text x="170" y="24" text-anchor="middle" class="hd">${O.figSpatial}</text>${Lt}<text x="170" y="222" text-anchor="middle" class="tt">${O.figSpatialSub}</text>
  <path d="M20 246h300" class="div"/>
  <text x="170" y="280" text-anchor="middle" class="hd">${O.figTemporal}</text>${Tt}<path d="M56 327c0-30 228-30 228 0" class="ar loop"/><text x="170" y="452" text-anchor="middle" class="tt">${O.figTemporalSub}</text>
</svg></figure>`;
}

function hl(code) {
  return esc(code).split('\n').map((ln) => ln.startsWith('$ ') ? `<i class="c">${ln}</i>` : ln
    .replace(/(&#39;|')(.*?)\1/g, '<i class="s">\'$2\'</i>')
    .replace(/\b(import|from|if|else)\b/g, '<i class="k">$1</i>')
    .replace(/\b(\d+(?:e-\d+)?)\b/g, '<i class="n">$1</i>')).join('\n');
}

function odyssPage(lang) {
  LC = lang;
  const L = T[lang], O = ODYSS[lang], F = RESEARCH_FEATURE;
  const home = L.path, other = ODYSS[lang === 'en' ? 'tr' : 'en'].path;
  const pct = (v) => (lang === 'tr' ? '%' + (v * 100).toFixed(1).replace('.', ',') : (v * 100).toFixed(1) + '%').replace(/[.,]0(%?)$/, '$1');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'SoftwareSourceCode', '@id': SITE.origin + '/odyssnet/#code', name: 'OdyssNet', codeRepository: F.url, programmingLanguage: 'Python', runtimePlatform: 'PyTorch', license: 'https://opensource.org/licenses/MIT', description: ODYSS.en.description, author: { '@id': SITE.origin + '/#person' }, url: SITE.origin + '/odyssnet/' },
    { '@type': 'WebPage', '@id': SITE.origin + O.path + '#page', url: SITE.origin + O.path, name: O.title, inLanguage: lang, isPartOf: { '@id': SITE.origin + '/#website' }, about: { '@id': SITE.origin + '/odyssnet/#code' }, dateModified: TODAY },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.origin + home },
      { '@type': 'ListItem', position: 2, name: O.crumb, item: SITE.origin + home + '#research' },
      { '@type': 'ListItem', position: 3, name: 'OdyssNet', item: SITE.origin + O.path } ] },
  ] };
  const s = (id, no, label, title, p) => sec(id, no, label, title, p);
  return `${head(L, { title: O.title, description: O.description, path: O.path, alt: { en: ODYSS.en.path, tr: ODYSS.tr.path }, ogType: 'article' })}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="sub">
${header(L, false, other)}
<main id="main">
<section class="phero" aria-labelledby="p-h">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">${SITE.name}</a> / <a href="${home}#research">${cap1(O.crumb)}</a> / <span aria-current="page">OdyssNet</span></nav>
    <div class="pgrid">
      <div>
        <p class="eyebrow">${cap1(O.eyebrow)}</p>
        <h1 id="p-h"><span class="ln"><span>OdyssNet</span></span></h1>
        <p class="lead">${O.lede}</p>
        <blockquote class="pq"><p>“${O.quote}”</p></blockquote>
        <div class="ctas"><a class="btn pri" href="${F.url}" rel="noopener">${O.ctaGh} ${ARROW}</a><a class="btn" href="${home}">${O.ctaHome}</a></div>
      </div>
      <figure class="pcore"><canvas id="core" class="print" data-panel role="img" aria-label="${esc(L.canvasLabel)}"></canvas><figcaption>${O.panelCap}</figcaption></figure>
    </div>
    <div class="stats kpi">${O.kpis.map((x) => `<div class="stat"><div class="n">${x.n}</div><div class="k">${cap1(x.k)}</div><p>${x.v}</p></div>`).join('')}</div>
  </div>
</section>

<section class="s" id="idea" aria-labelledby="idea-h">
  <div class="wrap">
    ${s('idea', '01', O.s1, O.s1h)}
    <div class="prose rv">${O.s1p.map((p) => `<p>${p}</p>`).join('')}</div>
    <div class="rv">${depthFig(O)}</div>
  </div>
</section>

<section class="s" id="bench" aria-labelledby="bench-h">
  <div class="wrap">
    ${s('bench', '02', O.s2, O.s2h, O.s2p)}
    <div class="tbl rv"><table><thead><tr>${O.th.map((t) => `<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>
    ${O.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td><td class="res">${r[3]}</td></tr>`).join('\n    ')}
    </tbody></table></div>
  </div>
</section>

<section class="s" id="hive" aria-labelledby="hive-h">
  <div class="wrap">
    ${s('hive', '03', O.s3, O.s3h, O.s3p)}
    <div class="hive rv">
      <table><caption class="sr">${O.s3h}</caption><thead><tr><th scope="col"><span class="sr">${O.s3}</span></th>${[1, 2, 3].map((n) => `<th scope="col">${cap1(O.hop)} ${n}</th>`).join('')}</tr></thead><tbody>
      ${O.hiveRows.map((r, i) => `<tr class="${i ? '' : 'on'}"><th scope="row">${r.k}</th>${r.v.map((v) => `<td><span class="bar" style="--v:${v}"><i></i></span><span class="mono">${pct(v)}</span></td>`).join('')}</tr>`).join('\n      ')}
      </tbody></table>
      <p class="hnote"><span class="cl"></span>${O.chance} ${pct(0.125)}. ${O.hiveNote}</p>
    </div>
  </div>
</section>

<section class="s" id="gen" aria-labelledby="gen-h">
  <div class="wrap">
    ${s('gen', '04', O.s4, O.s4h, O.s4p)}
    <figure class="gen rv"><span class="cy"><img src="${vimg(F.img)}" width="${F.imgW}" height="${F.imgH}" alt="${esc(O.imgAlt)}" loading="lazy" decoding="async"></span></figure>
  </div>
</section>

<section class="s use" id="use" aria-labelledby="use-h">
  <div class="wrap">
    ${s('use', '05', O.s5, O.s5h, O.s5p)}
    <figure class="code rv"><pre><code>${hl(ODYSS_CODE)}</code></pre><figcaption>${O.codeCap}</figcaption></figure>
    <p class="more rv">${O.more}</p>
    <div class="ctas rv"><a class="btn pri" href="${F.url}" rel="noopener">${O.ctaGh} ${ARROW}</a><a class="btn" href="${home}#contact">${L.nav.contact}</a></div>
  </div>
</section>
</main>
<footer class="site">
  <div class="wrap"><span>© ${new Date().getFullYear()} ${SITE.name}. ${L.foot}</span><a href="${SITE.repo}" rel="noopener">${L.footSrc}</a></div>
</footer>
<script src="/assets/site.js?v=${V.js}" defer></script>
</body>
</html>
`;
}

function gameFeature(lang) {
  const C = gameCopy[lang];
  return `<article id="sancak" class="tile big rv">
        <a class="shot cy" href="${paths[lang]}"><img src="${vimg('/assets/img/sancak/river.jpg')}" width="1600" height="900" alt="${C.river}" loading="lazy"></a>
        <div class="body"><div class="tg livedot">${C.tag}</div>
          <h3><a href="${paths[lang]}">Sancak</a></h3><p>${C.card}</p>
          <div class="acts"><a class="btn pri" href="${gameURL}">${C.play} ${ARROW}</a><a class="btn" href="${paths[lang]}">${C.about}</a></div>
        </div>
      </article>`;
}

function gamePage(lang) {
  LC=lang;
  const L=T[lang], C=gameCopy[lang], path=paths[lang], other=paths[L.switchLang];
  const gameId=gameURL+'#game';
  const ld={'@context':'https://schema.org','@graph':[
    {'@type':'VideoGame','@id':gameId,name:'Sancak',url:gameURL,inLanguage:['tr','en'],gamePlatform:'Web browser',genre:['RPG','Strategy'],description:C.card,
      author:{'@type':'Person','@id':SITE.origin+'/#person',name:SITE.name},image:SITE.origin+'/assets/img/sancak/river.jpg',isAccessibleForFree:true,sameAs:gameRepo},
    {'@type':'WebPage',url:SITE.origin+path,name:C.title,inLanguage:lang,mainEntity:{'@id':gameId},isPartOf:{'@id':SITE.origin+'/#website'}},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:SITE.name,item:SITE.origin+L.path},{'@type':'ListItem',position:2,name:'Sancak',item:SITE.origin+path}]}
  ]};
  const shot=(key,alt,loading='lazy')=>`<img width="1600" height="900" src="${vimg('/assets/img/sancak/'+key+'.jpg')}" loading="${loading}" alt="${esc(alt)}">`;
  const play=`<a class="btn pri" href="${gameURL}">${C.play} ${ARROW}</a>`;
  return `${head(L,{title:C.title,description:C.description,path,alt:paths,ogType:'article',gameImage:true})}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
</head>
<body class="sub">
${header(L,false,other)}
<main id="main" class="sk-project">
  <section class="phero"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${L.path}">${SITE.name}</a> / <a href="${L.path}#live">${L.s2}</a> / <span aria-current="page">Sancak</span></nav>
    <div class="pgrid">
      <div><p class="eyebrow">${C.tag}</p>
        <h1><span class="ln"><span>Sancak</span></span></h1>
        <p class="lead">${C.intro}</p>
        <div class="ctas">${play}<a class="btn" href="${gameRepo}">GitHub ${ARROW}</a></div>
        <p class="sk-access">${C.access}</p>
      </div>
      <figure>
        <div class="sk-split">
          ${shot('night',C.light+' · '+C.night,'eager')}
          ${shot('day',C.light+' · '+C.day,'eager')}
          <span>${C.day}</span><span>${C.night}</span>
          <i aria-hidden="true"></i>
          <input type="range" min="0" max="100" value="48" aria-label="${C.light}">
        </div>
        <figcaption>${C.drag}</figcaption>
      </figure>
    </div>
  </div></section>
  <section class="s" aria-labelledby="world-h"><div class="wrap">
    ${sec('world','01',C.chapter,C.heading,'')}
    ${C.chapters.slice(0,2).map(([h,p],i)=>`<article class="sk-scene"><figure class="cy">${i?shot('forest',C.grove):shot('river',C.river)}</figure><div><h3>${h}</h3><p>${p}</p></div></article>`).join('')}
    <article class="sk-close"><h3>${C.chapters[2][0]}</h3><p>${C.chapters[2][1]}</p><p>${C.note}</p>
      <div class="ctas">${play}<a class="btn" href="${L.path}#live">${C.back}</a></div>
    </article>
  </div></section>
</main>
<footer class="site"><div class="wrap"><span>© ${new Date().getFullYear()} ${SITE.name}. ${L.foot}</span><a href="${SITE.repo}">${L.footSrc}</a></div></footer>
<script src="/assets/site.js?v=${V.js}" defer></script>
</body>
</html>
`;
}

function notFound() {
  const L = T.en, R = T.tr;
  return `${head(L, { title: L.notFoundT, description: L.notFoundP, path: '/404.html', noindex: true })}
</head>
<body class="hero-page">
<main class="nf print" id="main">
  <div>
    <p class="code404">404 · h(t) → NaN</p>
    <h1>${L.notFoundH}</h1>
    <p>${L.notFoundP}<br><span lang="tr">${R.notFoundP}</span></p>
    <div class="ctas"><a class="btn pri" href="/">${L.notFoundCta}</a>
    <a class="btn" href="/tr/" lang="tr">${R.notFoundCta}</a></div>
  </div>
</main>
</body>
</html>
`;
}

out('index.html', page('en'));
out('tr/index.html', page('tr'));
out('odyssnet/index.html', odyssPage('en'));
out('tr/odyssnet/index.html', odyssPage('tr'));
for (const lang of ['en','tr']) out(paths[lang].slice(1)+'index.html',gamePage(lang));
out('404.html', notFound());
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[['/', '/', '/tr/'], ['/tr/', '/', '/tr/'], ['/odyssnet/', '/odyssnet/', '/tr/odyssnet/'], ['/tr/odyssnet/', '/odyssnet/', '/tr/odyssnet/'], ...Object.values(paths).map(p=>[p,paths.en,paths.tr])].map(([p, en, tr]) => `  <url>
    <loc>${SITE.origin}${p}</loc>
    <lastmod>${TODAY}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE.origin}${en}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${SITE.origin}${tr}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}${en}"/>
  </url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *
Allow: /
Disallow: /hermes/

Sitemap: ${SITE.origin}/sitemap.xml
`);
out('site.webmanifest', JSON.stringify({ name: SITE.name, short_name: 'Cahit', start_url: '/', display: 'browser', background_color: '#eef0ec', theme_color: '#0d2a4e', icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2) + '\n');
out('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="5" fill="#0d2a4e"/><g transform="translate(16 16) scale(.86) translate(-16 -16)">${markBody('#eef0ec')}</g></svg>\n`);
console.log('built', V);
