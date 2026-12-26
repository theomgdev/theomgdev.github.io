import { live } from './domains.mjs';
import { SITE, LIVE, RESEARCH, PAPERS, TOOLS } from './content.mjs';
import { gameURL } from './sancak.mjs';
import { prototypes } from './lab.mjs';
import { studioEntries } from './studio.mjs';
import { earlierWork } from './early.mjs';

export const routes = {
  demos: {en:'/demos/',tr:'/tr/demolar/'},
  research: {en:'/research/',tr:'/tr/arastirma/'},
  teams: {en:'/teams/',tr:'/tr/ekiple-calisma/'},
  lab: {en:'/lab/',tr:'/tr/laboratuvar/'},
  studio: { en: '/projects/freelance/', tr: '/tr/projeler/bagimsiz-isler/' },
  journey: { en: '/story/', tr: '/tr/hikayem/' },
  city: { en: '/projects/kentin-hikayeleri/', tr: '/tr/projeler/kentin-hikayeleri/' },
  projects: { en: '/projects/', tr: '/tr/projeler/' },
  rescue: { en: '/project-rescue/', tr: '/tr/proje-kurtarma/' },
  agents: { en: '/ai-engineering/', tr: '/tr/yapay-zeka/' },
  cv: { en: '/cv/', tr: '/tr/ozgecmis/' },
  odyss: { en: '/odyssnet/', tr: '/tr/odyssnet/' },
  videos: { en: '/videos/', tr: '/tr/videolar/' },
  koz: { en: '/koz/', tr: '/tr/koz/' },
  sancak: { en: '/projects/sancak/', tr: '/tr/projeler/sancak/' },
  charlie: { en: '/projects/charlie7/', tr: '/tr/projeler/charlie7/' },
  keyapp: { en: '/projects/the-key/', tr: '/tr/projeler/the-key/' },
  bars: { en: '/projects/dollarbars/', tr: '/tr/projeler/dollarbars/' },
};
export const categories = {
  ai:['AI & agents','Yapay zekâ ve ajanlar'], lab:['Research','Araştırma'],
  apps:['Products','Ürünler'], play:['Games & simulations','Oyun ve simülasyon'],
  design:['3D design','3B tasarım'], more:['Tools & contributions','Araçlar ve katkılar']
};

export const horror = 'https://www.appbrain.com/app/halloween-horror-well-3d/com.ckhgames.horrorwell';
export const life = 'https://github.com/MaxRobinsonTheGreat/LifeEngine/pull/77';
export const extended = 'https://github.com/SuperSpaceEye/LifeEngineExtended/pull/33';

function item(group, name, repo, en, tr, demo, page) {
  return {group,name,url:repo.startsWith('https:') ? repo : SITE.github+'/'+repo, d:{en,tr},demo,page};
}
const from = (projects, group) => projects.map(({name,d,url,src}) => item(group,name,src || url,d.en,d.tr,src && url));
export const projects = [
  item('ai','LLM Edge Bench','llm-edge-bench',
    'Compare anonymous answers, score them against a rubric, then reveal the models. Test whether instructions survive a long conversation.',
    'Yanıtları model adlarını görmeden karşılaştır, ölçütlerine göre puanla ve modelleri aç. Uzun sohbetlerde hangi talimatların unutulduğunu sına.',LIVE[2].url,'agents'),
  item('play','Sancak','sancak',
    'A browser RPG set in a procedural world inspired by medieval Anatolia. Trade by sea, build a dynasty and take your save offline.',
    'Orta Çağ Anadolu’sundan esinlenerek her oyunda ayrı bir dünya kurdum. Deniz ticareti yap, bir hanedan kur ve çevrimdışı oynamaya devam et.',gameURL,'sancak'),
  item('lab','OdyssNet','OdyssNet',
    'Draw a digit. Watch a recurrent network refine its guess over ten steps. The browser model scored 98.45% on the MNIST test set.',
    'Bir rakam çiz. Sinir ağının on adımda tahminini nasıl değiştirdiğini izle. Tarayıcıdaki model MNIST testinde %98,45 doğruluğa ulaştı.',live('OdyssNet')+'#playground','odyss'),
  item('apps','DollarBars','DollarBars',
    'Replay a session, map liquidity and compare buyer and seller activity. I tested Growth Compass on 65 markets, including 44 held out during development.',
    'Bir seansı yeniden oynat, likidite haritasını aç ve alıcılarla satıcıların hareketlerini karşılaştır. Growth Compass’ı 44’ü geliştirme aşamasında kullanılmayan 65 piyasada sınadım.',LIVE[1].url,'bars'),
  {group:'play',name:'KÖZ',page:'koz',demo:live('koz'),year:'2026',stack:'MMORPG · WebGPU',d:{
    en:'Open beta. Ride into a world inspired by Central Asian folklore. Hunt wolves, trade at the night market and try your first +1 at the forge. Free in the browser, no sign-up.',
    tr:'Açık beta. Orta Asya masallarından ilham alan bir dünyada kurt avla, gece pazarından alışveriş yap, demircide ilk +1’ini dene. Tarayıcıda ücretsiz, kayıt gerekmiyor.'
  }},
  {...item('apps','Argus Second Eye','Argus-Second-Eye',
    'Which app connected before the slowdown ended? In my fork of the Argus task manager for Windows, I added separate permissions for live connections and recorded TCP history over read-only MCP.',
    'Bilgisayar yavaşladığında hangi uygulama nereye bağlandı? Windows görev yöneticisi Argus’tan çatalladığım sürümde, salt okunur MCP üzerinden canlı bağlantılara ve TCP geçmişine erişim için ayrı izinler ekledim.',
    live('Argus-Second-Eye')), sample:'#network', stack:'Windows · Rust · MCP'},
  item('ai','Keel','keel',
    'A portable AGENTS.md for coding agents. It asks what a change costs the next maintainer and whether a test would catch a plausible mistake.',
    'Kodlama ajanları için taşınabilir bir AGENTS.md. Değişikliğin bakım maliyetini ve yazılan testin gerçek bir hatayı yakalayıp yakalamayacağını sorgulatıyor.'),
  item('ai','bume-rag','bume-rag',
    'An early retrieval experiment for agent memory. A benchmark combines SQLite full-text search and embeddings using reciprocal rank fusion.',
    'Ajan hafızası için erken aşamada bir erişim deneyi. SQLite metin aramasıyla vektör aramasının sonuçlarını sıralarına göre birleştirip ölçüyor.'),
  item('ai','Basira','basira',
    'Windows automation in Python. MotionMap uses pixel changes to prioritise where OCR and vision models should look. Try the conveyor demo.',
    'Python ile Windows otomasyonu. MotionMap, değişen piksellere bakarak metin tanıma ve görsel modeller için öncelikli bölgeleri seçiyor. Bant demosunda dene.',live('basira')),
  ...from([LIVE[0]],'play'),
  ...studioEntries,
  ...earlierWork,
  {...item('lab','Trade-Evo Experiments','Trade-Evo-Experiments',
    'I separated price updates from agent decisions in a JavaScript simulation and tested the market model with Jest.',
    'JavaScript simülasyonunda fiyat güncellemelerini ajan kararlarından ayırdım. Piyasa modelini Jest ile test ettim.'),year:'2024'},
  ...from(RESEARCH.slice(0,5),'lab'),
  ...from(LIVE.slice(3),'apps'),
  ...from(PAPERS,'lab').map((p,i)=>({...p,page:'research',fragment:['uti','emns'][i]})),
  item('ai','Charlie7','Charlie7','I rebuilt my 2024 statistical language model. Train it in a tab or compare its predictions with the original rule on Tiny Shakespeare.','2024’te yazdığım istatistiksel dil modelini yeniden kurdum. Tarayıcıda eğit veya Tiny Shakespeare üzerinde ilk kuralla karşılaştır.',live('Charlie7'),'charlie'),
  item('apps','The Key','The_Key','My 2023 Java planner for Android, rebuilt with habits, focus sessions and weekly reviews. The new APK is 91% smaller.','2023’te Java ile yazdığım Android planlayıcıya alışkanlık takibi, odak seansları ve haftalık değerlendirme ekledim. Yeni APK %91 daha küçük.',live('The_Key'),'keyapp'),
  item('apps','Risy DAO','Risy-DAO','Polygon smart contracts for token governance. My work included the initial deployment and tests.','Polygon üzerinde token tabanlı yönetişim sözleşmeleri. İlk dağıtımda ve testlerde çalıştım.'),
  item('apps','Engulf Indicator','Engulf-Indicator','A Pine Script indicator for spotting engulfing candles.','Yutan mum formasyonlarını işaretleyen Pine Script göstergesi.'),
  item('apps','Dynamic Non-Binary Grid Bot','DynamicNonBinaryGridBotStrategy','An experimental Solidity grid strategy for Uniswap V3.','Uniswap V3 için Solidity ile yazılmış deneysel bir ızgara stratejisi.'),
  item('play','Halloween: Horror Well 3D',horror,'A Unity game I published on Google Play, including the 3D models, graphics and in-app purchases. Now archived.','3B modellerini, grafiklerini ve uygulama içi satın alma sistemini de hazırladığım Unity oyunu. Google Play yayını sona erdi.'),
  item('play','LifeEngine',life,'Merged contribution. I added Perlin noise to generate organic walls in the simulation.','Kabul edilen katkı. Simülasyonda doğal görünümlü duvarlar üretmek için Perlin gürültüsü ekledim.'),
  item('play','LifeEngine Extended',extended,'Merged contribution. I extended world events with multiplication and division controls.','Kabul edilen katkı. Dünya olaylarına çarpma ve bölme seçenekleri ekledim.'),
  item('more','Paper Search MCP','paper-search-mcp/commit/dcb0f70','Fork patch. I fixed how the Zenodo and HAL connectors preserve author lists.','Çataldaki düzeltme. Zenodo ve HAL bağlayıcılarının yazar listelerini korumasını sağladım.'),
  ...from(TOOLS,'more').map(p=>p.name==='who-put-this-here'?{...p,name:'Who Put This Here?',group:'lab',page:'research',fragment:'rules'}:p),
  ...prototypes
];

export function projectUrl(project,lang) {
  if (project.sample) return project.demo+(lang==='tr'?'tr/':'');
  if (!project.page) return project.url;
  return routes[project.page][lang] + (project.fragment ? '#'+project.fragment : '');
}

export function demoUrl(project,lang) {
  const url=project.demo;
  if (project.sample) return url+(lang==='tr'?'tr/':'')+project.sample;
  if (project.page==='koz' && lang==='en') return url+'?lang=en';
  if (!url || lang!=='tr') return url;
  if (project.page==='odyss') return url.replace('#','?lang=tr#');
  return ['research','keyapp'].includes(project.page) ? url+'tr/' : url;
}
