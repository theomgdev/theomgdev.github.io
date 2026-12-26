import { videos, adviceCover } from './videos.mjs';
import { kozPage, screening, kozShot } from './koz.mjs';
import { subdomains, live } from './domains.mjs';
// node _build/build.mjs writes the bilingual portfolio to the Pages root.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gameURL, itchGame, gameRepo, paths, gameCopy } from './sancak.mjs';
import { ODYSS, ODYSS_CODE } from './odyssnet.mjs';
import { projects, categories, routes, horror, projectUrl, demoUrl } from './projects.mjs';
import {gallery,demoCount} from './demos.mjs';
import { notebook, prototypes } from './lab.mjs';
import { research, researchEntity } from './research.mjs';
import { preview, studioContent, shop, trades, itch } from './studio.mjs';
import { chapters, atlas, desk } from './journey.mjs';
import { offerCopy, timeline } from './story.mjs';
import { example } from './example.mjs';
import { SITE, RESEARCH_FEATURE, LIVE, STACK } from './content.mjs';
import { study, studies } from './cases.mjs';
import { teamPage } from './teams.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p, s) => { mkdirSync(dirname(join(ROOT, p)), { recursive: true }); writeFileSync(join(ROOT, p), s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const vimg = (p) => `${p}?v=${ver(p.replace(/^\//, ''))}`;
const ver = (p) => {
  // Match the deployed line endings even when Git checks text out as CRLF.
  const bytes = readFileSync(join(ROOT, p));
  const content = /\.(css|js)$/.test(p) ? bytes.toString('utf8').replace(/\r\n/g, '\n') : bytes;
  return createHash('sha1').update(content).digest('hex').slice(0, 8);
};
const V = { css: ver('assets/site.css'), js: ver('assets/site.js') };
const TODAY = new Date().toISOString().slice(0, 10);

const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 11.5l7-7M6 4.5h5.5V10"/></svg>';
function head(L, { title, description, path, noindex = false, alt = { en: '/', tr: '/tr/' }, ogType = 'profile', gameImage = false }) {
  const url = SITE.origin + path;
  const feature = ['journey','city','studio','research','lab','teams','demos',...studies].find(k=>routes[k][L.htmlLang]===path);
  const film = path===routes.koz[L.htmlLang];
  const collection = path===routes.videos[L.htmlLang];
  const og = collection ? SITE.origin+adviceCover : film ? SITE.origin+kozShot(L.htmlLang) : gameImage ? SITE.origin + '/assets/img/sancak/river.jpg' : `${SITE.origin}/assets/og-${feature ? feature+'-' : ''}${L.htmlLang}.png`;
  return `<!doctype html>
<html lang="${L.htmlLang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${url}">
${noindex ? '' : `<link rel="describedby" href="/llms.txt" type="text/plain">
<link rel="alternate" hreflang="en" href="${SITE.origin}${alt.en}">
<link rel="alternate" hreflang="tr" href="${SITE.origin}${alt.tr}">
<link rel="alternate" hreflang="x-default" href="${SITE.origin}${alt.en}">`}
<meta name="author" content="${SITE.name}">
<link rel="me" href="${SITE.github}">
<meta name="theme-color" content="#f8f7f2">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="${collection ? 1920 : film ? 1280 : gameImage ? 1600 : 1200}">
<meta property="og:image:height" content="${collection ? 1080 : film ? 720 : gameImage ? 900 : 630}">
<meta property="og:image:alt" content="${esc(film || collection ? title : gameImage ? gameCopy[L.htmlLang].river : feature ? title : L.ogAlt)}">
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
<link rel="stylesheet" href="/assets/site.css?v=${V.css}">`;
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

  const L = T[lang], O = ODYSS[lang], F = RESEARCH_FEATURE;
  const home = L.path, other = ODYSS[lang === 'en' ? 'tr' : 'en'].path;
  const pct = (v) => (lang === 'tr' ? '%' + (v * 100).toFixed(1).replace('.', ',') : (v * 100).toFixed(1) + '%').replace(/[.,]0(%?)$/, '$1');
  const ld = { '@context': 'https://schema.org', '@graph': [site,person,
    { '@type': 'SoftwareSourceCode', '@id': SITE.origin + '/odyssnet/#code', name: 'OdyssNet', codeRepository: F.url, programmingLanguage: 'Python', runtimePlatform: 'PyTorch', license: 'https://opensource.org/licenses/MIT', description: ODYSS.en.description, author: { '@id': SITE.origin + '/#person' }, url: SITE.origin + '/odyssnet/' },
    { '@type': 'WebPage', '@id': SITE.origin + O.path + '#page', url: SITE.origin + O.path, name: O.title, inLanguage: lang, isPartOf: { '@id': SITE.origin + '/#website' }, about: { '@id': SITE.origin + '/odyssnet/#code' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.origin + home },
      { '@type': 'ListItem', position: 2, name: O.crumb, item: SITE.origin + home + '#work' },
      { '@type': 'ListItem', position: 3, name: 'OdyssNet', item: SITE.origin + O.path } ] },
  ] };
  const s = (id, no, label, title, p) => sec(id, no, label, title, p);
  return `${head(L, { title: O.title, description: O.description, path: O.path, alt: { en: ODYSS.en.path, tr: ODYSS.tr.path }, ogType: 'article' })}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body class="sub">
<script defer src="/assets/core.js?v=${ver('assets/core.js')}"></script>
${header(L, false, other)}
<main id="main">
<section class="phero" aria-labelledby="p-h">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">${SITE.name}</a> / <a href="${home}#work">${String(O.crumb)}</a> / <span aria-current="page">OdyssNet</span></nav>
    <div class="pgrid">
      <div>
        <p class="eyebrow">${String(O.eyebrow)}</p>
        <h1 id="p-h"><span class="ln"><span>OdyssNet</span></span></h1>
        <p class="lead">${O.lede}</p>
        <blockquote class="pq"><p>“${O.quote}”</p></blockquote>
        <div class="ctas"><a class="btn hot" href="${live('OdyssNet')}${lang==='tr'?'?lang=tr':''}#playground">${L.t('Draw a digit','Bir rakam çiz')} ${ARROW}</a><a class="btn" href="${F.url}">${O.ctaGh} ${ARROW}</a></div>
      </div>
      <figure class="pcore"><canvas id="core" class="print" role="img" aria-label="${esc(L.canvasLabel)}"></canvas><figcaption>${O.panelCap}</figcaption></figure>
    </div>
    <div class="stats kpi">${O.kpis.map((x) => `<div class="stat"><div class="n">${x.n}</div><div class="k">${String(x.k)}</div><p>${x.v}</p></div>`).join('')}</div>
  </div>
</section>

<section class="s" id="idea" aria-labelledby="idea-h">
  <div class="wrap">
    ${s('idea', '01', O.s1, O.s1h)}
    <div class="prose">${O.s1p.map((p) => `<p>${p}</p>`).join('')}</div>
    <div>${depthFig(O)}</div>
  </div>
</section>

<section class="s" id="bench" aria-labelledby="bench-h">
  <div class="wrap">
    ${s('bench', '02', O.s2, O.s2h, O.s2p)}
    <div class="tbl"><table><thead><tr>${O.th.map((t) => `<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>
    ${O.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td><td class="res">${r[3]}</td></tr>`).join('\n    ')}
    </tbody></table></div>
  </div>
</section>

<section class="s" id="hive" aria-labelledby="hive-h">
  <div class="wrap">
    ${s('hive', '03', O.s3, O.s3h, O.s3p)}
    <div class="hive">
      <table><caption class="sr">${O.s3h}</caption><thead><tr><th scope="col"><span class="sr">${O.s3}</span></th>${[1, 2, 3].map((n) => `<th scope="col">${String(O.hop)} ${n}</th>`).join('')}</tr></thead><tbody>
      ${O.hiveRows.map((r, i) => `<tr class="${i ? '' : 'on'}"><th scope="row">${r.k}</th>${r.v.map((v) => `<td><span class="bar" style="--v:${v}"><i></i></span><span class="mono">${pct(v)}</span></td>`).join('')}</tr>`).join('\n      ')}
      </tbody></table>
      <p class="hnote"><span class="cl"></span>${O.chance} ${pct(0.125)}. ${O.hiveNote}</p>
    </div>
  </div>
</section>

<section class="s" id="gen" aria-labelledby="gen-h">
  <div class="wrap">
    ${s('gen', '04', O.s4, O.s4h, O.s4p)}
    <figure class="gen"><span class="cy"><img src="${vimg(F.img)}" width="${F.imgW}" height="${F.imgH}" alt="${esc(O.imgAlt)}" loading="lazy" decoding="async"></span></figure>
  </div>
</section>

<section class="s use" id="use" aria-labelledby="use-h">
  <div class="wrap">
    ${s('use', '05', O.s5, O.s5h, O.s5p)}
    <figure class="code"><pre><code>${hl(ODYSS_CODE)}</code></pre><figcaption>${O.codeCap}</figcaption></figure>
    <p class="more">${O.more}</p>
    <p class="more">${L.t('On my RTX 3060 Ti, splitting the table across GPU memory, RAM and disk cut peak VRAM from 3.00 to 1.49 GiB over 2,000 steps. Disk reads were cached. The table included test text, so I use that run only to measure resource costs.',
      'RTX 3060 Ti’da tabloyu GPU, RAM ve diske bölünce 2.000 adımda tepe VRAM kullanımı 3,00 GiB’den 1,49 GiB’ye indi. Disk verisi önbellekteydi. Tabloya test metni de girdiği için bu deneyden yalnızca kaynak maliyetini aktarıyorum.')}</p>
    <p class="more">${L.t('In a separate run I kept the test text out of both training and table construction. After 20.48 million tokens, a table learned from scratch matched the teacher most closely across five configurations. KL fell from 1.247 without a table to 1.078, at a cost of 12.2 minutes instead of 5.3. This measures agreement with the teacher, not answer quality.',
      'Ayrı bir deneyde test metnini hem eğitimden hem tablo hazırlığından ayırdım. 20,48 milyon token sonunda beş yapılandırma içinde öğretmen modele en çok sıfırdan öğrenen tablo yaklaştı. Tablosuz koşuda 1,247 olan KL değeri 1,078’e düştü. Süre 5,3 dakikadan 12,2’ye çıktı. KL burada öğrencinin öğretmenin tahminlerine ne kadar yaklaştığını ölçüyor. Yanıt kalitesi ayrı bir soru.')}</p>
    <div class="links">${link(F.url+'/blob/main/research/runs/2026-12-23-scale-20m'+L.t('','_TR')+'.md',L.t('Compare all five runs','Beş koşuyu karşılaştır'))}${link(F.url+'/blob/main/research/runs/2026-12-19-memory-arms.md',L.t('Memory measurements','Bellek ölçümleri'))}${link(routes.research[lang],L.t('Three independent papers','Üç bağımsız araştırma'))}${link(routes.charlie[lang],'Charlie7')}</div>
    <div class="ctas"><a class="btn pri" href="${F.url}" rel="noopener">${O.ctaGh} ${ARROW}</a><a class="btn" href="${home}#contact">${L.nav.contact}</a></div>
  </div>
</section>
</main>
${footer(L)}
`;
}

function gamePage(lang) {

  const L=T[lang], C=gameCopy[lang], path=paths[lang], other=paths[L.switchLang];
  const gameId=gameURL+'#game';
  const ld={'@context':'https://schema.org','@graph':[site,person,
    {'@type':'VideoGame','@id':gameId,name:'Sancak',url:gameURL,inLanguage:['tr','en'],gamePlatform:'Web browser',genre:['RPG','Strategy'],description:C.card,
      author:{'@type':'Person','@id':SITE.origin+'/#person',name:SITE.name},image:SITE.origin+'/assets/img/sancak/river.jpg',isAccessibleForFree:true,sameAs:[gameRepo,itchGame]},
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
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${L.path}">${SITE.name}</a> / <a href="${routes.projects[lang]}">${L.s2}</a> / <span aria-current="page">Sancak</span></nav>
    <div class="pgrid">
      <div><p class="eyebrow">${C.tag}</p>
        <h1><span class="ln"><span>Sancak</span></span></h1>
        <p class="lead">${C.intro}</p>
        <div class="ctas">${play}<a class="btn" href="${itchGame}">${L.t('Play on itch.io','itch.io’da oyna')} ${ARROW}</a><a class="btn" href="${gameRepo}">GitHub ${ARROW}</a></div>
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
      <p>${L.t('Sail between harbours, join a guild and follow your family history. You can also play offline after the first load and export your save to another device.','Limanlar arasında ticaret yap, bir loncaya katıl ve ailenin geçmişini izle. İlk yüklemeden sonra çevrimdışı oynayabilir, oyun kaydını başka bir cihaza taşıyabilirsin.')}</p>
      <div class="ctas">${play}<a class="btn" href="${L.path}#work">${C.back}</a></div>
      <p><a href="${routes.koz[lang]}">${L.t('Play my other RPG, KÖZ, in open beta','Diğer oyunum KÖZ’ü açık betada oyna')} ↗</a></p>
    </article>
  </div></section>
</main>
${footer(L)}
`;
}




const homes = {en:'/',tr:'/tr/'};
function locale(lang) {
  const tr = lang === 'tr', t = (en,turkish) => tr ? turkish : en;
  return {htmlLang:lang, locale:t('en_US','tr_TR'),path:homes[lang],switchLang:t('tr','en'),t,
    role:t('Senior Full-Stack Engineer & AI Researcher','Kıdemli Yazılım Mühendisi ve Yapay Zekâ Araştırmacısı'),
    nav:{work:t('Work','Projeler'),services:t('Services','Hizmetler'),about:t('My story','Hikâyem'),cv:t('Résumé','Özgeçmiş'),contact:t('Let’s talk','İletişim')},
    s2:t('Projects','Projeler'), ogAlt:t('Cahit Karahan, software and AI engineer','Cahit Karahan, yazılım ve yapay zekâ mühendisi'),
    canvasLabel:t('Interactive recurrent network of 56 neurons','56 nöronlu etkileşimli tekrarlayan ağ')};
}
const T={en:locale('en'),tr:locale('tr')};
const glyph = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const arrow = glyph('<path d="M5 12h14m-6-6 6 6-6 6"/>');
const down = glyph('<path d="M12 4v16m-7-7 7 7 7-7"/>');
const copy = glyph('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/>');
const mark = `<path fill="currentColor" d="M32 10A18 18 0 1 0 32 32l-7-5a9.5 9.5 0 1 1 0-12zM31 3h9v13L52 3h11L47 20l16 19H51L40 25v14h-9z"/><circle cx="69" cy="34.5" r="4.8" fill="#ff4a12"/>`;
const logo = `<svg viewBox="0 0 75 42" aria-hidden="true">${mark}</svg>`;
const social = {
  GitHub: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.18c-3.24.7-3.92-1.37-3.92-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.05-.73.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.04 1.77 2.72 1.26 3.39.97.1-.75.4-1.26.73-1.55-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.2-3.12-.12-.29-.52-1.48.11-3.08 0 0 .98-.31 3.19 1.19a11 11 0 0 1 5.81 0c2.21-1.5 3.19-1.19 3.19-1.19.63 1.6.23 2.79.11 3.08a4.5 4.5 0 0 1 1.2 3.12c0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>',
  LinkedIn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.6 8.3h3.1v10H4.6zm1.55-5a1.82 1.82 0 1 0 0 3.64 1.82 1.82 0 0 0 0-3.64zm3.62 5h3v1.38h.04c.42-.8 1.44-1.65 2.97-1.65 3.16 0 3.75 2.08 3.75 4.8v5.47h-3.12v-4.85c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.56v4.94H9.77z"/></svg>'
};
const socials = Object.entries(social).map(([k,v])=>`<a rel="me" href="${SITE[k.toLowerCase()]}" aria-label="${k}" title="${k}">${v}</a>`).join('');
function header(L,home,other) {
  const {nav:n,t,path,htmlLang:lang}=L, root=home?'':path;
  return `<a class="skip" href="#main">${t('Skip to content','İçeriğe geç')}</a>
<header class="mast wrap">
  <a href="${path}" class="logo" aria-label="Cahit Karahan">${logo}</a>
  <nav id="menu" aria-label="${t('Main','Ana menü')}">
    ${['work','services'].map(id=>`<a href="${root}#${id}">${n[id]}</a>`).join('')}
    <a href="${routes.videos[lang]}">${t('Videos','Videolar')}</a>
    <a href="${routes.research[lang]}">${t('Research','Araştırma')}</a>
    <a href="${routes.studio[lang]}">${t('3D studio','3B atölye')}</a>
    <a href="${routes.journey[lang]}">${n.about}</a>
    <a href="${routes.cv[lang]}">${n.cv} ${ARROW}</a>
  </nav>
  <div class="actions"><div class="lang">${['en','tr'].map(k=>k===lang?`<b aria-current="true">${k}</b>`:`<a lang="${k}" hreflang="${k}" href="${other}" aria-label="${k==='en'?'English':'Türkçe'}">${k}</a>`).join('<span>/</span>')}</div>
  <a href="${root}#contact" class="btn pri">${n.contact} ${ARROW}</a>
  <button id="hamburger" aria-expanded="false" aria-controls="menu" aria-label="${t('Menu','Menü')}"><i></i><i></i></button></div>
</header>`;
}
function footer({t,path}) {
  return `<footer class="wrap site"><div>© ${TODAY.slice(0,4)} Cahit Karahan</div><a href="${SITE.repo}">${t('Site source','Kaynak kodu')} ${ARROW}</a><a href="${path}">${t('Home','Ana sayfa')}</a></footer>
<script src="/assets/site.js?v=${V.js}" defer></script></body></html>`;
}
const sec = (id,no,label,title,p) => `<div class="sh"><span class="kicker">${label}</span><h2 id="${id}-h">${title}</h2>${p?`<p>${p}</p>`:''}</div>`;
const person={
  '@type':'Person','@id':SITE.origin+'/#person',name:SITE.name,url:SITE.origin+'/',
  alternateName:SITE.handle,jobTitle:'Senior Full-Stack Engineer', email:SITE.email,
  homeLocation:{'@type':'City',name:'Ankara',containedInPlace:{'@type':'Country',name:'Türkiye'}},
  knowsLanguage:['en','tr'],sameAs:[SITE.github,SITE.linkedin,itch,SITE.youtube,SITE.tiktok,SITE.instagram,SITE.x,shop,trades],
  knowsAbout:['Software project rescue','Technical leadership','Programming education','Web application deployment','AI agents','LLM evaluation','PyTorch','CUDA','React','WebGL','Node.js','Prompt engineering','Blender','WooCommerce']
};
const site={'@type':'WebSite','@id':SITE.origin+'/#website',url:SITE.origin+'/',name:SITE.name,inLanguage:['en','tr'],author:{'@id':person['@id']}};
function layout(L,key,title,description,body,entity) {
  const {htmlLang:lang,switchLang}=L,home=key==='home',alt=home?homes:routes[key],path=alt[lang];
  const profile=home||key==='cv',url=SITE.origin+path;
  const page = {'@type':profile?'ProfilePage':['projects','research','demos','videos'].includes(key)?'CollectionPage':'WebPage', '@id':url+'#page',author:{'@id':person['@id']},url,name:title,description,inLanguage:lang,isPartOf:{'@id':site['@id']},mainEntity:entity||{'@id':person['@id']}};
  const graph=[site,person,page];
  if(home){
    const services=['rescue','agents'].map(k=>serviceEntity(L,k,offerCopy(L.t,k)));
    graph.push(...services);
    page.mentions=services.map(s=>({'@id':s['@id']}));
  }
  if(!home) graph.push({'@type':'BreadcrumbList',itemListElement:[SITE.name,title].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:SITE.origin+L.path}))});
  return `${head(L,{path,title,description,alt,ogType:profile?'profile':'website'})}
${home||key==='koz'?`<link rel="stylesheet" href="/assets/koz.css?v=${ver('assets/koz.css')}">`:''}
${home||key==='studio'?`<link rel="stylesheet" href="/assets/studio.css?v=${ver('assets/studio.css')}">`:''}
${key==='research'?`<link rel="stylesheet" href="/assets/research.css?v=${ver('assets/research.css')}">`:''}
${['teams','demos','videos'].includes(key)?`<link rel="stylesheet" href="/assets/${key}.css?v=${ver('assets/'+key+'.css')}">`:''}
${home||studies.includes(key)?`<link rel="stylesheet" href="/assets/studies.css?v=${ver('assets/studies.css')}">`:''}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>
</head><body class="${key}">${header(L,home,alt[switchLang])}
<main id="main">${body}</main>${footer(L)}`;
}
const link = (href,label,cls='textlink',icon=arrow)=>`<a href="${href}" class="${cls}">${label} ${icon}</a>`;
const mail=(subject,body='')=>`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}`;

function contact(L) {
  const {t}=L;
  const address = (email, label) => `<div class="email"><a href="mailto:${email}">${email.replace('@','<wbr>@')}</a><button data-copy="${email}" aria-label="${label}">${copy}</button><span role="status"></span></div>`;
  return `<section class="dark" id="contact"><div class="wrap">
    <div><div class="status">${t('Open to work','Yeni işlere açığım')}</div>
    <h2>${t('Let’s talk','Konuşalım')}<em>.</em></h2>
    <p>${t('Tell me what you’re building, where you’re stuck and what a good outcome looks like. A few lines will do.','Ne geliştirdiğini, nerede takıldığını ve neyi başarmak istediğini anlat. Birkaç satır yeter.')}</p>
    ${address(SITE.email,t('Copy work email','İş e-postasını kopyala'))}
    ${address(SITE.alternateEmail,t('Copy Gmail address','Gmail adresini kopyala'))}</div>
    <div class="brief"><h3>${t('Start an email','E-posta taslağı aç')}</h3>
    ${[[t('Rescue a project','Yarım kalan projem var'),t('I need help shipping','Projemi yayına almak istiyorum'),t('What works so far…\nWhat is blocked…\nTarget launch…','Şu an çalışan kısım…\nTakıldığım nokta…\nHedef tarih…')],[t('Build an AI system','Yapay zekâ sistemi kuralım'),t('AI engineering project','Yapay zekâ projesi'),t('Task to automate…\nWhat I’ve tried…\nHow we’ll measure success…','Otomatikleştirmek istediğim iş…\nDenediklerim…\nBaşarı ölçütü…')],[t('Commission 3D work','3B model veya sahne yaptırmak istiyorum'),t('3D project','3B proje'),t('Scene or object…\nEngine and formats…\nTarget devices…','Sahne veya nesne…\nOyun motoru ve formatlar…\nHedef cihazlar…')],[t('Discuss a role','İş teklifi hakkında görüşelim'),t('Role at our company','Ekibimizde açık pozisyon'),t('Team and product…\nRole and scope…\nLocation and compensation…','Ekip ve ürün…\nPozisyon ve sorumluluklar…\nÇalışma şekli ve ücret…')]].map(([label,subject,body])=>link(mail(subject,t('Hi Cahit,','Merhaba Cahit,')+'\n\n'+body),label,'route',ARROW)).join('')}
    <div class="socials">${socials}
      <a rel="me" href="${itch}" aria-label="itch.io" title="itch.io"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10v11h18V10M4 3h16l2 5q-2 4-5 1-3 3-5 0-2 3-5 0-3 3-5-1zM6 16h6m-3-3v6m6-2h1m1-3h1"/></svg></a>
      <a rel="me" href="${SITE.youtube}" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M4 4.8Q12 4 20 4.8Q23.5 5.2 23.5 12T20 19.2Q12 20 4 19.2Q.5 18.8.5 12T4 4.8M10 8.4v7.2l6-3.6z"/></svg></a>
      <a rel="me" href="${SITE.instagram}" aria-label="Instagram" title="Instagram">${glyph('<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/><circle cx="18" cy="6" r=".5"/>')}</a>
      <a rel="me" href="${SITE.tiktok}" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13 2h3.8c.3 2.9 2.1 4.6 5.1 5v3.7a10 10 0 0 1-5.1-1.5v6.5A7 7 0 1 1 10 9v3.8a3.2 3.2 0 1 0 3 3z"/></svg></a>
      <a rel="me" href="${SITE.x}" aria-label="X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 3h5l13 18h-5zM21 3l-7.7 8.3M3 21l7.7-8.3"/></svg></a>
    </div></div>
  </div></section>`;
}

function homePage(L) {
  const {t,htmlLang:lang}=L;
  const hero=`<section class="wrap hero">
    <div class="intro">
      <div class="status">${t('Available for work','Yeni işlere açığım')}</div>
      <h1>Cahit<br>Karahan<em>.</em></h1>
      <h2>${L.role}</h2>
      <p>${t('I taught myself to code at 12. I build AI agents independently and help teams ship stalled software. I led a mobile project and taught programming to about 20 students.','12 yaşımda kendi kendime kod yazmayı öğrendim. Bağımsız olarak yapay zekâ ajanları geliştiriyor, ekiplerle yarım kalan projeleri yayına alıyorum. Bir mobil projede ekibe liderlik ettim, yaklaşık 20 öğrenciye programlama öğrettim.')}</p>
      <div class="hero-actions">${link('#work',t('View projects','Projeleri incele'),'btn hot',down)}${link(routes.teams[lang],t('How I work with teams','Ekiple nasıl çalışıyorum?'))}</div>
      <div class="socials">${socials}<a class="film-link" href="${routes.videos[lang]}">${t('Watch my videos','Videolarımı izle')} ↗</a><a class="film-link" href="${live('koz')}${lang==='en'?'?lang=en':''}">${t('Play KÖZ','KÖZ’ü oyna')} ↗</a></div>
    </div>
    <figure class="island">
      <img src="/assets/img/island.webp" srcset="/assets/img/island-sm.webp 640w, /assets/img/island.webp 1254w" sizes="(max-width:760px) 92vw, (max-width:1440px) 45vw, 650px" width="1254" height="1254" fetchpriority="high" alt="${t('An Anatolian hilltop fortress growing out of circuit boards and cables','Devre kartları ve kabloların üstünde yükselen bir Anadolu kalesi')}">
      <button class="zoom" data-zoom aria-label="${t('Enlarge illustration','Çizimi büyüt')}">${glyph('<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>')}</button>
    </figure>
    <dialog id="art"><button class="zoom" autofocus aria-label="${t('Close','Kapat')}">×</button><img loading="lazy" src="/assets/img/island.webp" width="1254" height="1254" alt="${t('Castle above the circuits','Devrelerin üzerindeki kale')}"></dialog>
  </section>
  <div class="wrap facts">
  ${[['17',t('Years coding','Yıldır kod yazıyorum'),'#about'],['2017',t('Android release','Android oyunu'),routes.journey[lang]+'#well'],[String(projects.length),t('Projects & WIP','Proje ve deney'),routes.projects[lang]],[String(demoCount),t('Live demos','Canlı demo'),routes.demos[lang]]].map(([n,label,url])=>`<a href="${url}"><strong>${n}</strong><span>${label}</span></a>`).join('')}
  </div>`;
  const features=`<section class="wrap section" id="work"><span id="live"></span>
    <div class="section-head"><h2>${t('Selected work','Öne çıkan işler')}<em>.</em></h2>${link(routes.demos[lang],t('Live demos','Canlı demolar')+` (${demoCount})`)}</div>
    <div class="features">${[1,0,2,3].map(i=>{
      const p=projects[i],href=p.page?routes[p.page][lang]:demoUrl(p,lang);
      const img=['llm-edge-bench.webp','sancak/river.jpg','','dollarbars.webp'][i];
      const tag=['AI · LLM Evals','WebGL · JavaScript','PyTorch · CUDA','Data · JavaScript'][i];
      return `<article id="${i===1?'sancak':i===2?'odyssnet':'case-'+i}">
        <a class="visual" href="${href}" aria-label="${p.name}">${img?`<img width="1200" height="675" src="/assets/img/${img}" alt="" loading="lazy">`:`<canvas id="core" aria-hidden="true"></canvas>`}</a>
        <div class="tag">${tag}</div><h3>${link(href,p.name,'project-title',ARROW)}</h3><p>${p.d[lang]}</p>
        <div class="links"${i===2?' id="research"':''}>${p.page?link(href,t('Read the story','Detayları oku')):''}${p.demo?link(demoUrl(p,lang),i===1?t('Play','Oyna'):t('Live demo','Canlı demo'),'textlink',ARROW):''}${link(p.url,'GitHub','textlink',ARROW)}${i===2?link(routes.research[lang],t('Three papers','Üç makale')):''}</div>
      </article>`;
    }).join('')}</div>
    <div class="build-notes">${[['Charlie7','2024 → 2026 · NLP'],['The Key','2023 → 2026 · Android'],['Argus Second Eye','Windows · MCP']].map(([name,tag])=>{
      const p=projects.find(p=>p.name===name);
      return `<article><div class="tag">${tag}</div><h3>${link(p.page||p.sample?projectUrl(p,lang):demoUrl(p,lang),name,'project-title')}</h3><p>${p.d[lang]}</p></article>`;
    }).join('')}</div>
    <script defer src="/assets/core.js?v=${ver('assets/core.js')}"></script>
    ${screening(L)}
    ${preview(L,routes.studio[lang],arrow)}
    <div class="more-projects">${link(routes.projects[lang],t('Explore all projects','Tüm projeleri keşfet'),'btn')}${link(routes.lab[lang],t('Prototypes & experiments','Prototipler ve deneyler')+' ('+prototypes.length+')')}</div>
  </section>`;
  const services=`<section id="services" class="section tint"><div class="wrap split">
    <h2>${t('How I can help','Birlikte çalışalım')}<em>.</em></h2>
    <div>${[[t('Get a stalled project live','Yarım kalan projeyi yayına alalım'),t('Send me the last thing that worked. I’ll review the code, trace the failure and agree on a release plan with you. Your team gets tests and a repeatable deployment.','Son çalışan sürümden başlayalım. Kodu inceleyip sorunun kaynağını bulayım. İlk sürümün kapsamını birlikte belirleyelim. Ekibine testleri ve tekrar kullanılabilir bir dağıtım sürecini teslim edeyim.'),routes.rescue[lang]],
    [t('Make AI agents reliable','Güvenilir yapay zekâ ajanları kuralım'),t('I design prompts, tools, memory and fallback rules. Together we build tests from the mistakes your agents actually make.','Promptları, araçları, hafızayı ve yedek model kurallarını tasarlıyorum. Ajanlarının gerçek hatalarından test senaryoları çıkarıyoruz.'),routes.agents[lang]],
    [t('Work with your developers','Ekibinle birlikte geliştirelim'),t('We can pair on a bug, agree on a test and walk through the release together. See how I led a mobile project, taught programming and contributed to two existing codebases.','Bir hatayı birlikte inceleyip testini yazabilir, yayına birlikte çıkabiliriz. Mobil projede ekibe nasıl liderlik ettiğimi, gönüllü derslerimi ve iki açık kaynak projesine katkılarımı incele.'),routes.teams[lang]]].map(([title,text,href])=>`<a class="offer" href="${href}"><h3>${title} ${arrow}</h3><p>${text}</p></a>`).join('')}</div>
  </div></section>`;
  const about=portrait(L);
  return layout(L,'home',`Cahit Karahan | ${L.role}`,t('Self-taught full-stack engineer with 17 years of coding experience. I build AI agents, mentor developers and help teams ship stalled software.','17 yıldır kod yazan bağımsız yazılım mühendisi Cahit Karahan. Yapay zekâ ajanları geliştiriyor, yazılımcılara mentorluk yapıyor ve ekiplerle projeleri yayına alıyorum.'),hero+features+services+about+contact(L));
}

function portrait(L) {
  const {t,htmlLang:lang}=L;
  return `<section class="wrap section" id="about">
    <div class="split biography">
      <div><span class="kicker">${t('Independent since the beginning','Bağımsız bir yol')}</span>
        <h2>${t('17 years in projects','Projelerle 17 yıl')}<em>.</em></h2>
        <div class="place">${glyph('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')} Ankara, Türkiye <time></time></div>
      </div>
      <div class="story">
        <p>${t('At 12, I taught myself to make a game in Scratch. I called it “8 scrolling full”. A few years later, I was making a living building software for other people.','12 yaşımda Scratch’te kendi kendime oyun yapmayı öğrendim. İlk oyunuma “8 scrolling full” adını verdim. Birkaç yıl sonra geçimimi başkaları için yazılım geliştirerek sağlıyordum.')}</p>
        <p>${t('Most of my early work went straight to a client. I’d build the site, write the admin panel and hand over the keys. My own games taught me the rest, from modelling the first object to dealing with a crash on someone else’s phone.','İlk işlerimin çoğunu doğrudan müşteriye teslim ettim. Siteyi kuruyor, yönetim panelini yazıyor, müşterinin içeriği kendi başına güncelleyebildiğinden emin oluyordum. Kendi oyunlarımsa bana 3B modellemeden başkasının telefonunda çıkan hatayı çözmeye kadar bambaşka işler öğretti.')}</p>
        <p>${t('Later, I volunteered to teach C and C++ to about 20 students. Our sessions grew to include C#, Unity and Blender.','Ders çıkışlarında yaklaşık 20 öğrenciye gönüllü olarak C ve C++ öğrettim. Ardından C#, Unity ve Blender’a geçtik.')}</p>
        ${link(routes.teams[lang]+'#teaching',t('Try a programming lesson','Uygulamalı örneği dene'))}
      </div>
    </div>
    <ol class="milestones">${[
      ['2017','Horror Well',t('Published on Google Play','Google Play’de yayımladım'),routes.journey[lang]+'#well'],
      ['2019','Kentin Hikayeleri',t('Led the mobile app team','Mobil uygulama ekibini yönettim'),routes.city[lang]],
      ['2020','Kaybolmuşlar',t('Automated editorial work','Yayın akışını otomatikleştirdim'),routes.journey[lang]+'#publishing'],
      ['2021','CGTrader',t('Published 7 Blender models','7 Blender modeli yayımladım'),routes.studio[lang]],
      [t('Today','Bugün'),'LLM Edge Bench',t('Testing AI recovery','Ajanların hatadan dönüşünü ölçüyorum'),routes.agents[lang]]
    ].map(([date,name,caption,url])=>`<li><a href="${url}"><span>${date}</span><strong>${name}</strong><small>${caption}</small></a></li>`).join('')}</ol>
    <div class="ctas">${link(routes.journey[lang],t('Explore my story','Hikâyemi keşfet'),'btn pri') }${link(pdf(lang),t('Résumé PDF','Özgeçmiş PDF'),'textlink',down)}</div>
  </section>`;
}

function journey(L) {
  const {t,htmlLang:lang}=L;
  const entries=chapters(L);
  const title=t('17 years in software, told through projects','Bağımsız bir yazılımcının projelerle geçen 17 yılı');
  const excerpt=t('I taught myself to code at 12. This is the story of the games, client work, teams and experiments that taught me how to ship.','12 yaşımda kendi kendime kod yazmayı öğrendim. Bir işi başından sonuna götürmeyi ise oyunlardan, müşteri projelerinden ve birlikte çalıştığım ekiplerden öğrendim.');
  const body=`<div class="wrap section">
    <header class="history-head"><div><a class="kicker" href="${L.path}#about">Cahit Karahan</a>
      <h1>${t('17 years in projects','Projelerle 17 yıl')}<em>.</em></h1><p class="lead">${excerpt}</p>
      ${link(routes.cv[lang],t('One-page résumé','Tek sayfalık özgeçmiş'))}<div>${link(routes.teams[lang],t('Leadership and mentoring','Ekip liderliği ve mentorluk'))}</div></div>${desk(t)}</header>
    <div class="history">
      <nav aria-label="${t('Chapters','Bölümler')}">${entries.map(([id,date,name])=>`<a href="#${id}">${name.split(' · ')[0]}</a>`).join('')}</nav>
      <div>${entries.map(([id,date,name,a,b,links])=>`<article id="${id}">
        <span class="kicker">${date}</span><h2>${name}</h2><p>${a}</p>${b?`<p>${b}</p>`:''}
        ${links.length?`<div class="links">${links.map(([url,label])=>link(url,label,'textlink',url.startsWith('/')?arrow:ARROW)).join('')}</div>`:''}</article>`).join('')}
      <div class="ctas">${link(routes.projects[lang],t('All projects','Tüm projeler'),'btn pri')}${link(pdf(lang),t('Download CV','Özgeçmiş indir'),'textlink',down)}</div></div>
    </div></div>${contact(L)}`;
  return layout(L,'journey',title+' | Cahit Karahan',excerpt,body);
}

function city(L) {
  const {t,htmlLang:lang}=L;
  const summary=t('I led an intern team at JeoIT in Bilkent, Ankara. We built an Angular city guide that could still tell a place’s story when the phone lost its signal.','Ankara Bilkent’teki JeoIT stajımda stajyer ekibine liderlik ettim. Angular ile geliştirdiğimiz kent rehberi, telefonun bağlantısı kesilse bile kayıtlı hikâyeleri anlatabiliyordu.');
  const log=[
    ['09',t('Write the walkthrough','Önce yürüyüşü yazdım'),t('I wrote 20 user scenarios. Some were small, like opening a picture. Others asked how much storage a visitor could spare and what would happen if the phone ran out of space.','20 kullanım senaryosu yazdım. Bazısı bir fotoğrafı büyütmek kadar basitti. Bazısında ise kullanıcının telefonda ne kadar alan ayırabileceğini ve yer kalmazsa ne yapacağımızı düşündüm.')],
    ['23–24',t('Separate the map from the stories','Haritayla içeriği ayırdık'),t('We connected a content management system to a Leaflet map. I moved data handling out of the screen controller into services. The screen could ask for a story without having to know where it came from.','Leaflet haritasını içerik yönetim sistemine bağladık. Veriyi işleyen kodu ekran denetleyicisinden alıp servislere taşıdım. Böylece ekran, hikâyenin nereden geldiğini bilmeden onu isteyebildi.')],
    ['25–26',t('Handle a disappearing signal','Yükleme sırasında bağlantı kesilirse'),t('A network check at startup only tells you about that instant. We also had to handle timeouts and losing the connection while the loading screen was already open.','Başlangıçta yapılan bağlantı kontrolü yalnızca o anı gösteriyor. Yükleme ekranı açıkken bağlantı koptuğunda veya sunucu zamanında cevap vermediğinde de uygulamanın ne yapacağını belirledik.')],
    ['30–31',t('Read from the device','Telefondaki kopyayı açtık'),t('I added local storage and a path for reading saved content after a disconnect. By July 30 we had a working offline Android build. The following day I fixed scrolling and offline behaviour.','İçeriği telefona kaydeden ve bağlantı kesildiğinde kayıtlı kopyayı okuyan kodu ekledim. 30 Temmuz’da çevrimdışı çalışan bir Android sürümümüz vardı. Ertesi gün kaydırma ve çevrimdışı kullanım hatalarını giderdim.')]
  ];
  const body=`<div class="wrap section">
    <header class="history-head"><div><a href="${routes.journey[lang]}#city" class="kicker">${t('July 2019 · Mobile engineering','Temmuz 2019 · Mobil uygulama')}</a>
    <h1>Kentin Hikayeleri<em>.</em></h1><p class="lead">${summary}</p>
    <div class="links">${link('#log',t('Build log','Geliştirme günlüğü'),'textlink',down)}${link(SITE.linkedin,t('Project credit','Proje künyesi'),'textlink',ARROW)}</div></div>${atlas(t)}</header>
    <section class="walkthrough" id="log"><h2>${t('What if the signal drops?','Ya bağlantı koparsa?')}</h2>
      <p>${t('A visitor taps a pin on the map, walks into a passage and loses reception. Here’s how that ordinary moment shaped our release.','Ziyaretçi haritadaki bir noktaya dokunuyor. Bir geçide girince telefon çekmemeye başlıyor. Bu sıradan an, teslim ettiğimiz sürümü şekillendirdi.')}</p>
      ${log.map(([day,name,desc])=>`<article><span>${t('Jul '+day,day+' Tem')}</span><div><h3>${name}</h3><p>${desc}</p></div></article>`).join('')}
    </section>
    <section class="lab-notes" hidden>
      <div><span class="kicker">${t('Interactive example','Etkileşimli örnek')}</span><h2>${t('Try the handoff','Bağlantıyı kes')}</h2>
      <p>${t('Open one story while connected. Go offline and try both places. Only the story you opened should remain available.','Bağlantı varken bir hikâye aç. Ardından çevrimdışına geç ve iki yeri de dene. Yalnızca açtığın hikâyeye erişebilmelisin.')}</p>
      <small>${t('A new illustration of the data flow with fictional places. It changes only this example, never your network settings.','Bu sayfa için hazırladığım örnek, kurgusal mekânlarla veri akışını gösteriyor. Cihazının bağlantı ayarlarına dokunmuyor.')}</small></div>
      <div class="reader"><div class="lab-bar"><button data-signal role="switch" aria-checked="true">${t('Connection','Bağlantı')}</button><span data-state></span></div>
      <div class="stops">${[[t('Clock tower','Saat kulesi'),t('Every Friday the watchmaker would climb 84 steps to wind the clock before the market opened.','Saatçi her cuma pazar kurulmadan 84 basamak çıkar, kulenin saatini kurardı.')],[t('Stone bridge','Taş köprü'),t('The last stone on the bridge bears a small tulip, the mark of the youngest apprentice.','Köprünün son taşında küçük bir lale var. Bu, en genç çırağın imzası.')]].map(([name,story])=>`<button data-story="${esc(story)}">${name}</button>`).join('')}</div>
      <output aria-live="polite"></output><button data-clear class="textlink">${t('Start over','Baştan dene')}</button></div>
    </section>
    <div class="walkthrough takeaway"><h2>${t('What I took with me','Bugüne taşıdığım ders')}</h2>
      <p>${t('I ask teams to describe the moment a user could lose something. In this app it was access to a story. Years later, in Sancak, it was a player’s progress when two save requests arrived together. A specific failure gives us a specific release test.','Ekipten, kullanıcının bir şey kaybedebileceği anı tarif etmesini istiyorum. Burada bir hikâyeye erişim söz konusuydu. Yıllar sonra Sancak’ta ise üst üste iki kayıt isteği geldiğinde oyuncunun ilerlemesiydi. O anı tarif edebildiğimizde yayına çıkmadan önce neyi sınayacağımızı da biliyoruz.')}</p>
      <div class="ctas">${link(routes.rescue[lang],t('How I rescue projects','Projeleri nasıl devralıyorum'),'btn pri')}${link(routes.journey[lang],t('My story','Hikâyem'))}</div>
    </div></div>${contact(L)}`;
  return layout(L,'city',t('Kentin Hikayeleri | Building an offline city guide | Cahit Karahan','Kentin Hikayeleri | Çevrimdışı kent rehberi | Cahit Karahan'),summary,body,
    {'@type':'Article',headline:'Kentin Hikayeleri',author:{'@id':person['@id']},inLanguage:lang,image:SITE.origin+'/assets/img/atlas.webp',description:summary});
}


function lab(L) {
  const {title,description,body}=notebook(L,{mail,koz:routes.koz[L.htmlLang],archive:routes.projects[L.htmlLang],link,arrow:ARROW});
  return layout(L,'lab',title+L.t(' · AI & Software',' · Yapay zekâ ve yazılım')+' | Cahit Karahan',description,body+contact(L));
}

function papers(L) {
  const {t,htmlLang:lang}=L;
  return layout(L,'research',t('AI research · Papers and experiments','Yapay zekâ araştırmaları · Makaleler ve deneyler')+' | Cahit Karahan',
    t('Read my three independent manuscripts, compare learning rules with real experiment data and try OdyssNet in your browser. Includes code and results.',
    'Üç bağımsız araştırmamın metin ve kodlarını incele, öğrenme kurallarını deney verileriyle karşılaştır ve OdyssNet’i tarayıcıda dene.'),
    research(lang),researchEntity());
}
function studio(L) {
  const {title,description,content,entity}=studioContent(L,{link,arrow:ARROW,mail,archive:routes.projects[L.htmlLang]});
  return layout(L,'studio',title+' | Cahit Karahan',description,content,entity);
}

const projectName = (p,lang)=>lang==='tr' && p.localized ? p.localized : p.name;

function archive(L){
  const {t,htmlLang:lang}=L;
  const filters = {all:['All','Tümü'],wip:['Prototypes · WIP','Prototipler · WIP'],earlier:['Earlier work','Eski işler'],...categories,demo:['Live sites','Yayındaki siteler']};
  const list=projects.map((p,i)=>{
    const href=p.page||p.sample?projectUrl(p,lang):demoUrl(p,lang)||p.url;
    return `<article class="record" data-group="${p.group}${p.wip?' wip':(p.fragment&&p.page!=='research'&&p.year!=='2026')||p.page==='city'?' earlier':''}${p.demo?' demo':''}">
      <div class="tag">${p.wip?'<b class="wip">WIP</b> ':''}${t(...categories[p.group])}${p.year?' · '+p.year:''}</div>
      <div><h2><a href="${href}">${projectName(p,lang)}</a></h2><p>${p.d[lang]}</p>${p.stack?'<small class="tools-used">'+p.stack+'</small>':''}</div>
      <div class="links">${p.page?link(href,t('Details','Detay')):''}${p.demo?link(demoUrl(p,lang),p.page==='koz'?t('Play open beta','Açık betayı oyna'):p.sample?t('Try example','Örneği dene'):p.page==='research'?t('Try experiment','Deneyi aç'):p.page==='keyapp'?t('App site','Uygulama sitesi'):t('Live demo','Canlı demo'),'textlink',ARROW):''}${p.page==='sancak'?link(itchGame,'itch.io','textlink',ARROW):''}${p.url?link(p.url,p.source||(p.url===horror?'AppBrain':'GitHub'),'textlink',ARROW):''}</div>
    </article>`;
  }).join('');
  const body=`<section class="wrap section">
    <div class="kicker">${t('Project archive','Proje arşivi')}</div>
    <h1>${L.s2}<em>.</em></h1>
    ${link(routes.demos[lang],t('Live demos','Canlı demolar')+` (${demoCount})`)}
    <div class="filter" hidden>
      <input type="search" aria-label="${t('Search projects','Proje ara')}" placeholder="${t('Search projects…','Proje ara…')}">
      <div>${Object.entries(filters).map(([k,v])=>`<button data-filter="${k}" aria-pressed="${k==='all'}">${t(...v)}</button>`).join('')}</div>
      <output aria-live="polite"></output>
    </div>
    <p id="empty" hidden>${t('No matches. Try another category or search term.','Sonuç bulunamadı. Kategoriyi veya arama terimini değiştir.')}</p>${list}
  </section>`;
  return layout(L,'projects',t('Software, AI projects and open source contributions','Yazılım, yapay zekâ projeleri ve açık kaynak katkıları')+' | Cahit Karahan',t('Explore AI experiments, games, Blender models, WooCommerce projects and open source contributions.','Yapay zekâ deneylerimi, oyunlarımı, Blender modellerimi, WooCommerce projelerimi ve açık kaynak katkılarımı incele.'),body,{'@type':'ItemList',itemListElement:projects.map((p,i)=>({'@type':'ListItem',name:projectName(p,lang),position:i+1,url:new URL(projectUrl(p,lang),SITE.origin).href}))});
}

function serviceEntity({htmlLang:lang},key,c) {
  const url=SITE.origin+routes[key][lang];
  return {
    '@type':'Service','@id':url+'#service',url,name:c.title,description:c.description,
    provider:{'@id':person['@id']},mainEntityOfPage:{'@id':url+'#page'},
    availableChannel:{'@type':'ServiceChannel',serviceUrl:url+'#contact',availableLanguage:['English','Turkish']}
  };
}

function service(L,key){
  const {t,htmlLang:lang}=L, c=offerCopy(t,key),ai=key==='agents';
  const cta=link(mail(c.title,t('Hi Cahit,','Merhaba Cahit,')+'\n\n'+c.body),c.cta,'btn hot',ARROW);
  const body=`<div class="wrap section">
    <a class="kicker" href="${L.path}#services">${L.nav.services}</a>
    <h1>${c.heading}</h1><p class="lead">${c.intro}</p>${cta}
    <div class="section split">
      <h2>${t('How I work','Nasıl çalışıyorum')}<em>.</em></h2>
      <div>${c.steps.map(([name,text,repo])=>`<article class="offer"><h3>${repo?link(SITE.github+'/'+repo,name,'',ARROW):name}</h3><p>${text}</p></article>`).join('')}</div>
    </div>
    <div id="evidence" class="example split">
      <img src="/assets/img/${ai?'llm-edge-bench.webp':'sancak/forest.jpg'}" width="1200" height="675" alt="${c.example}" loading="lazy">
      <div><h2>${c.example}</h2><p>${c.text}</p>
        <div class="links">${ai?link(LIVE[2].url,t('Open editor','Editörü aç'),'textlink',ARROW):link(saveTests,t('Read the tests','Testleri incele'),'textlink',ARROW)}
        ${link(ai?LIVE[2].src:paths[lang],ai?'GitHub':'Sancak')}</div></div>
    <div class="links">${ai?link(routes.charlie[lang],t('Charlie7 · Compare model scores','Charlie7 · Model sonuçlarını karşılaştır'))+link(live('basira'),t('Basira · Try MotionMap','Basira · MotionMap’i dene')):link(routes.keyapp[lang],t('The Key · Rebuilding an Android app','The Key · Android uygulamasını yeniden kurmak'))+link(routes.bars[lang],t('DollarBars · Explore the chart','DollarBars · Grafiği incele'))}</div>
    </div>
${ai?`<section class="section split" id="argus"><h2>${t('What can an assistant see?','Bir asistan neyi görebilir?')}</h2>
      <div><p>${t('A Windows app uploaded data at 14:30. By the time you ask which server it contacted, the connection has closed. A live query comes back empty.','Bir Windows uygulaması saat 14.30’da veri gönderdi. Hangi sunucuya bağlandığını sorana kadar bağlantı kapandı. Canlı sorgu boş döndü.')}</p>
      <p>${t('In Argus Second Eye, my independent fork of Argus, I gave the user two separate choices. An assistant can read live connections, look up recorded TCP samples, or do both. Both permissions start off. A five-second sample can miss a short connection.','Argus’tan çatalladığım Argus Second Eye’da kullanıcıya iki ayrı seçim sundum. Asistan canlı bağlantıları okuyabilir, kaydedilmiş TCP örneklerini sorgulayabilir veya ikisini de yapabilir. İki izin de başlangıçta kapalı. Beş saniyede bir örnek alındığı için kısa bağlantılar gözden kaçabilir.')}</p>
      <div class="links">${link(live('Argus-Second-Eye')+t('#network','tr/#network'),t('Compare both queries','İki sorguyu karşılaştır'))}${link(SITE.github+'/Argus-Second-Eye/blob/main/REVIEW.md',t('Read my review notes','İnceleme notlarımı oku'))}</div></div></section>`:''}${ai?example(t)+'<div class="links">'+link(routes.lab[lang]+'#retiarius',t('Explore 150 measurements from Retiarius','Retiarius deneyinin 150 ölçümünü incele'))+link(routes.lab[lang]+'#jev-ish',t('How I tested Jev','Jev’i nasıl sınadım'))+'</div>':""}
    <section class="section split" id="questions" aria-labelledby="questions-title">
      <h2 id="questions-title">${ai?t('Testing an agent','Ajanı sınarken'):t('Before a handover','Projeyi devretmeden önce')}<em>.</em></h2>
      <div>${c.questions.map(([q,a])=>`<article class="offer"><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join('')}
        <div class="links">${link(ai?routes.rescue[lang]:routes.agents[lang],ai?t('Help with deployment','Yayına alma desteği'):t('Help with AI agents','Yapay zekâ ajanları için destek'))}</div>
      </div>
    </section>
  </div>${contact(L)}`;
  return layout(L,key,c.title+' | Cahit Karahan',c.description,body,serviceEntity(L,key,c));
}
const pdf=lang=>`/assets/cahit-karahan-${lang}.pdf`;
function resume(L){
  const {t,htmlLang:lang,path}=L;
  const description=t('Senior full-stack engineer and independent AI researcher in Ankara. 17 years writing code, from browser games to agent infrastructure.','Ankara’da kıdemli yazılım mühendisi ve bağımsız yapay zekâ araştırmacısı. Tarayıcı oyunlarından ajan altyapılarına uzanan 17 yıllık kodlama deneyimi.');
  const body=`<section class="wrap section resume"><div class="section-head"><h1>Cahit Karahan<em>.</em></h1>
    <a class="btn hot" download href="${pdf(lang)}">${t('Download PDF','PDF indir')} ${down}</a></div>
    <h2>${L.role}</h2>
    <div class="details"><span>Ankara, Türkiye</span>${lang==='tr'?'<span>Askerlik tamamlandı</span>':''}<a href="mailto:${SITE.email}"><strong>${SITE.email}</strong></a><a href="mailto:${SITE.alternateEmail}">${SITE.alternateEmail}</a><span class="profiles"><a href="${SITE.github}">github.com/theomgdev</a><a href="${SITE.linkedin}">LinkedIn</a><a href="${SITE.origin+path}">cahitkarahan.com${path}</a></span></div>
    <p>${t('I taught myself to code at 12. In 17 years I’ve shipped independent projects, led a team and taught C and C++ to about 20 students as a volunteer. I work in English and Turkish.','12 yaşımda kendi kendime kod yazmayı öğrendim. 17 yıldır bağımsız projeler geliştiriyor ve ekiplerle çalışıyorum. Yaklaşık 20 öğrenciye gönüllü C ve C++ dersleri verdim. Türkçe ve İngilizce çalışıyorum.')}</p>
    <h2>${link(routes.teams[lang],t('Leadership, mentoring & independent work','Liderlik, mentorluk ve bağımsız işler'),'',ARROW)}</h2>
    ${timeline(L).map(([year,name,text,url])=>`<article><span>${year}</span><div><h3>${url?link(url,name,'',ARROW):name}</h3><p>${text}</p></div></article>`).join('')}
    <h2>${t('Current engineering projects','Güncel mühendislik projeleri')}</h2>
    ${[
      ['koz','KÖZ',t('Shipped an AI-assisted WebGPU MMORPG with a Rust server to open beta.','WebGPU ve Rust ile geliştirdiğim çok oyunculu RPG’yi açık betaya taşıdım.')],
      ['videos','YouTube',t('I playtest my games and share lessons from 17 years of coding.','Oyunlarımı denerken teknik kararlarımı ve 17 yılda öğrendiklerimi anlatıyorum.')],
      ['agents','LLM Edge Bench',t('Built blind model comparisons and rubric scoring. I design fallback policies for Hermes and OmniRoute.','Kör model karşılaştırması ve ölçüt bazlı puanlama geliştirdim. Hermes ve OmniRoute için yedek model kuralları tasarlıyorum.')],
      ['Argus-Second-Eye','Argus Second Eye',t('Added opt-in TCP history to a Windows task manager fork and exposed it to AI assistants via read-only MCP.','Argus’un bağımsız sürümüne isteğe bağlı TCP geçmişi ve MCP ile sorgulama ekledim.')],
      ['sancak','Sancak',t('Built a procedural WebGL role-playing game. I fixed overlapping saves and wrote regression tests to protect player progress.','WebGL rol yapma oyunumda çakışan kayıtları düzelttim ve regresyon testleri yazdım.')],
      ['odyss','OdyssNet',t('Built a recurrent PyTorch library and an interactive digit classifier with 98.45% MNIST test accuracy.','PyTorch ile yazdığım rakam tanıma modeli MNIST testinde %98,45 doğruluğa ulaştı.')],
      ['research',t('AI research','Araştırma'),t('Released three manuscripts with code on memory, mutation resistance and agent behaviour.','Bellek, mutasyona direnç ve ajan davranışı üzerine üç çalışmayı deney kodlarıyla paylaştım.')],
      ['studio','First Ember',t('Built 204 Blender models, an offline 3D atlas and a playable gathering quest.','204 Blender modeli, çevrimdışı 3B atlas ve oynanabilir bir kaynak toplama görevi hazırladım.')],
      ['charlie','Charlie7',t('Rebuilt my statistical language model and measured prediction cost on Tiny Shakespeare.','İstatistiksel dil modelimi yeniden kurup Tiny Shakespeare üzerinde tahmin maliyetini ölçtüm.')],
      ['bars','DollarBars',t('Built market replay and tested the portfolio engine on 65 markets.','Seans tekrarı geliştirdim ve portföy motorunu 65 piyasada sınadım.')],
      ['basira','Basira',t('Used motion to prioritise screen regions for OCR in Python.','Python ile hareketli ekran bölgelerine metin tanımada öncelik verdim.')]
    ].map(([key,name,text])=>`<article><a href="${routes[key]?routes[key][lang]:live(key)+(key==='Argus-Second-Eye'&&lang==='tr'?'tr/':'')}">${name}</a><p>${text}</p></article>`).join('')}
    <h2>${t('Technical skills','Teknik beceriler')}</h2>
    ${STACK.map(({k,v})=>`<article><span>${k[lang]}</span><p>${v}</p></article>`).join('')}
    <div class="ctas">${link(routes.journey[lang],t('All milestones','Yolculuğum'))}${link(routes.projects[lang],t('Project archive','Proje arşivi'))}</div>
  </section>`;
  return layout(L,'cv','Cahit Karahan | '+L.nav.cv+' · '+L.role,description,body);
}

// Pin the test lines so future edits to the game cannot change the cited example.
const saveTests=gameRepo+'/blob/51f331d24f6bb9d0e8c816bb3480b6fc38048b88/tests/trade-save.test.mjs#L21-L37';
const pairs=Object.entries({home:homes,...routes});
// Only date substantial changes to both translations. Omit dates we cannot verify.
const modified = {
  research:'2026-12-20', studio:'2026-12-20', teams:'2026-12-19',
  home:'2026-12-26', videos:'2026-12-26', demos:'2026-12-24', projects:'2026-12-24',
  sancak:'2026-12-24', koz:'2026-12-26', lab:'2026-12-24', odyss:'2026-12-23',
  agents:'2026-12-22', keyapp:'2026-12-22', bars:'2026-12-22', cv:'2026-12-26'
};
for(const [lang,L] of Object.entries(T)){
  const renderers={home:homePage,videos:()=>videos(L,{layout,link}),koz:()=>kozPage(L,{layout,link,ver}),demos:()=>gallery(L,{layout,link,arrow:ARROW,vimg,ver,mail}),research:papers,teams:()=>teamPage(L,{layout,link,mail}),lab,studio,journey,city,projects:archive,agents:service,rescue:service,cv:resume,odyss:()=>odyssPage(lang),sancak:()=>gamePage(lang)};
  for (const key of studies) renderers[key]=()=>study(L,key,{link,layout,mail,ver});
  for(const [key,render] of Object.entries(renderers)){
    const path=(key==='home'?homes:routes[key])[lang];
    out(path.slice(1)+'index.html',render(L,key));
  }
}
out('404.html',`${head(T.en,{path:'/404.html',title:'404 | Cahit Karahan',description:'Page not found',noindex:true,ogType:'website'})}</head>
<body><main class="wrap section"><a class="logo" href="/">${logo}</a><h1>404<em>.</em></h1><p>Page not found. <span lang="tr">Sayfa bulunamadı.</span></p>
<div class="ctas">${link('/','Home','btn pri')}${link('/tr/','Ana sayfa','btn')}</div></main></body></html>`);
out('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap(([key,pair])=>Object.values(pair).map(path=>`  <url>
    <loc>${SITE.origin}${path}</loc>${modified[key] ? `\n    <lastmod>${modified[key]}</lastmod>` : ''}
${Object.entries({...pair,'x-default':pair.en}).map(([lang,p])=>`    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE.origin}${p}"/>`).join('\n')}
  </url>`)).join('\n')}
</urlset>`);
// Submit this cross-site index through the verified Domain property.
const managed = new Set(['Argus-Second-Eye','EMNS','UTI','The_Key','basira','who-put-this-here']);
const standalone = new Set();
const projectMaps = [SITE.origin+'/sitemap-demos.xml'];
for (const [repo] of Object.entries(subdomains)) {
  const home = live(repo);
  if (managed.has(repo)) projectMaps.push(home+'sitemap.xml');
  else standalone.add(home);
}
out('sitemap-demos.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...standalone].sort().map(path=>`  <url><loc>${esc(path)}</loc></url>`).join('\n')}
</urlset>
`);
out('sitemap-projects.xml',`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${projectMaps.sort().map(path=>`  <sitemap><loc>${esc(path)}</loc></sitemap>`).join('\n')}
</sitemapindex>
`);
// One short discovery file. Link to the same HTML a visitor reads, in both languages.
function readingList({htmlLang:lang,t}) {
  const titles = {
    demos: t('Live demos','Canlı demolar'),
    home: t('Portfolio and contact','Portfolyo ve iletişim'),
    teams:t('Team leadership, volunteer teaching and merged contributions','Ekip liderliği, gönüllü eğitim ve kabul edilen katkılar'),
    rescue: offerCopy(t,'rescue').title,
    agents: offerCopy(t,'agents').title,
    projects: t('Project archive, including experiments and contributions','Deneyler ve katkılar dahil proje arşivi'),
    sancak: t('Sancak — browser game and save reliability','Sancak — tarayıcı oyunu ve kayıt güvenilirliği'),
    charlie:t('Charlie7 — statistical language modelling','Charlie7 — istatistiksel dil modelleme'),
    videos:t('Videos — learning to code with AI and playing KÖZ','Videolar — yapay zekâ çağında yazılım ve KÖZ'),
    koz:t('KÖZ — open beta, two playtests and a visual journal','KÖZ — açık beta, iki bölüm ve görsel günlük'),
    keyapp:t('The Key — Android planner rebuild','The Key — Android planlayıcıyı yenilemek'),
    bars:t('DollarBars — market replay and simulated trading','DollarBars — seans tekrarı ve sanal işlemler'),
    city: t('Kentin Hikayeleri — leading an offline Android project','Kentin Hikayeleri — çevrimdışı Android uygulamasında ekip liderliği'),
    research:t('Three independent manuscripts, code and experiments','Üç bağımsız araştırma, kaynak kodu ve deneyler'),
    studio: t('Blender studio — Roadside 48, First Ember and free game assets','Blender atölyesi — Roadside 48, First Ember ve ücretsiz oyun modelleri'),
    odyss: t('OdyssNet — neural architecture and MNIST experiments','OdyssNet — sinir ağı mimarisi ve MNIST deneyleri'),
    lab: t('Research notebook and prototypes in progress','Araştırma notları ve geliştirme aşamasındaki prototipler'),
    journey: t('Independent work and project history','Bağımsız çalışmalar ve proje geçmişi'),
    cv: t('Résumé and technical skills','Özgeçmiş ve teknik beceriler')
  };
  return Object.entries(titles).map(([key,title])=>{
    const path=(key==='home'?homes:routes[key])[lang];
    return `- [${title}](${SITE.origin}${path})`;
  }).join('\n');
}
out('llms.txt',`# ${SITE.name}

> Independent full-stack engineer and AI researcher in Ankara, Türkiye. Cahit takes over unfinished web apps, resolves deployment failures and builds AI agent harnesses and evaluations. He led the intern team behind an offline Android city guide and taught programming to about 20 students as a volunteer. He works in English and Turkish.

Contact Cahit directly at [${SITE.email}](mailto:${SITE.email}) for projects, roles and research.

## English

${readingList(T.en)}

## Türkçe

${readingList(T.tr)}

## Source code and demos

- [KÖZ — bilingual browser game on itch.io](https://theomgdev.itch.io/koz)
- [KÖZ — play the open beta in your browser](${live('koz')})
- [Sancak — play the browser RPG on itch.io (18+)](${itchGame})
- [Sancak — overlapping saves and failed writes](${saveTests})
- [Argus Second Eye — Windows task manager fork, read-only MCP and opt-in TCP history](${live('Argus-Second-Eye')})
- [Argus Second Eye — örnek bağlantı sorgusu](${live('Argus-Second-Eye')}tr/#network)
- [DollarBars — market replay, liquidity and order flow](${live('DollarBars')})
- [The Key — Android planner and goal builder](${live('The_Key')})
- [LLM Edge Bench — evaluation editor](${LIVE[2].url})
- [LLM Edge Bench — source code](${LIVE[2].src})
- [OdyssNet — interactive digit classifier](${live('OdyssNet')}#playground)
- [First Ember and Roadside 48 — 3D asset store](${itch}/)
- [Camp at Dusk — six free props](${itch}/camp-at-dusk)
- [OdyssNet — source code](${RESEARCH_FEATURE.url})
- [${SITE.name} on GitHub](${SITE.github})
`);
out('robots.txt',`User-agent: *
Disallow: /hermes/
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
Sitemap: ${SITE.origin}/sitemap-projects.xml
`);
out('site.webmanifest', JSON.stringify({name:SITE.name,short_name:'Cahit',start_url:'/',display:'browser',background_color:'#f8f7f2',theme_color:'#f8f7f2',icons:[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml'},{src:'/icon-512.png',sizes:'512x512',type:'image/png'}]},null,2));
out('favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="-5 -21 84 84"><rect x="-5" y="-21" width="84" height="84" rx="16" fill="#f8f7f2"/><g color="#141414">${mark}</g></svg>`);
console.log('Built',pairs.length*2,'pages and 404.',V);
