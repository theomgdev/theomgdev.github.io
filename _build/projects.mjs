import { SITE, LIVE, RESEARCH, PAPERS, TOOLS } from './content.mjs';
import { gameURL } from './sancak.mjs';
import { prototypes } from './lab.mjs';
import { studioEntries } from './studio.mjs';
import { earlierWork } from './early.mjs';

export const routes = {
  lab: {en:'/lab/',tr:'/tr/laboratuvar/'},
  studio: { en: '/projects/freelance/', tr: '/tr/projeler/bagimsiz-isler/' },
  journey: { en: '/story/', tr: '/tr/hikayem/' },
  city: { en: '/projects/kentin-hikayeleri/', tr: '/tr/projeler/kentin-hikayeleri/' },
  projects: { en: '/projects/', tr: '/tr/projeler/' },
  rescue: { en: '/project-rescue/', tr: '/tr/proje-kurtarma/' },
  agents: { en: '/ai-engineering/', tr: '/tr/yapay-zeka/' },
  cv: { en: '/cv/', tr: '/tr/ozgecmis/' },
  odyss: { en: '/odyssnet/', tr: '/tr/odyssnet/' },
  sancak: { en: '/projects/sancak/', tr: '/tr/projeler/sancak/' },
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
    'Design branching tests for language models. Give a hint after a wrong answer, cap retries and see which model recovers.',
    'Dil modelleri için dallanan testler kur. Yanlış cevapta ipucu ver, deneme sayısını sınırla ve hangi modelin toparlandığını gör.',LIVE[2].url,'agents'),
  item('play','Sancak','sancak',
    'A medieval Anatolian RPG in a browser tab. One seed generates the terrain, trade routes and settlements of a world your heirs inherit.',
    'Orta Çağ Anadolu’sundan esinlenen bir tarayıcı RPG’si. Tek bir başlangıç değeri, varislerine bırakacağın dünyanın arazisini, ticaret yollarını ve yerleşimlerini belirliyor.',gameURL,'sancak'),
  item('lab','OdyssNet','OdyssNet',
    'How far can you push a single recurrent matrix? One 634-parameter experiment reached 89.89% accuracy on MNIST.',
    'Tek bir matrisi tekrar tekrar çalıştırarak ne kadar ileri gidebiliriz? 634 parametreli bir deneyde MNIST doğruluğu %89,89’a ulaştı.',null,'odyss'),
  item('apps','DollarBars','DollarBars',
    'A market microscope. Each bar holds the same dollar volume, so a minute of frantic trading can take up more space than a quiet night.',
    'Her mum aynı dolar hacmini temsil ediyor. Böylece hareketli bir dakika, grafikte sakin geçen bir geceden daha fazla yer kaplayabiliyor.',LIVE[1].url),
  item('ai','Keel','keel',
    'A portable AGENTS.md for coding agents. It asks what a change costs the next maintainer and whether a test would catch a plausible mistake.',
    'Kodlama ajanları için taşınabilir bir AGENTS.md. Değişikliğin bakım maliyetini ve yazılan testin gerçek bir hatayı yakalayıp yakalamayacağını sorgulatıyor.'),
  item('ai','bume-rag','bume-rag',
    'An early retrieval experiment for agent memory. A benchmark combines SQLite full-text search and embeddings using reciprocal rank fusion.',
    'Ajan hafızası için erken aşamada bir erişim deneyi. SQLite metin aramasıyla vektör aramasının sonuçlarını sıralarına göre birleştirip ölçüyor.'),
  item('ai','Basira','basira',
    'A Python desktop automation library. Identify a control by describing it, then let a vision model find it on screen.',
    'Python ile masaüstü otomasyonu. Tıklanacak düğmeyi tarif ediyorsun, görsel model ekrandaki yerini buluyor.'),
  ...from([LIVE[0]],'play'),
  ...studioEntries,
  ...earlierWork,
  {...item('lab','Trade-Evo Experiments','Trade-Evo-Experiments',
    'I separated price updates from agent decisions in a JavaScript simulation. I used Jest to test the market model before building a visual strategy editor in Trade-Evo Lab.',
    'JavaScript simülasyonunda fiyat güncellemelerini ajan kararlarından ayırdım. Trade-Evo Lab’deki görsel strateji editöründen önce piyasa modelini Jest ile test ettim.'),year:'2024'},
  ...from(RESEARCH.slice(0,5),'lab'),
  ...from(LIVE.slice(3),'apps'),
  ...from(PAPERS,'lab'),
  item('ai','Charlie7','Charlie7','An early text generator built around learned patterns in a sample corpus.','Örnek metinlerdeki örüntülerden yeni metin üreten ilk denemelerimden.'),
  item('apps','The Key','The_Key','A native Android goal planner written in Java. I fixed a crash related to storage permissions and updated the manifest for Android 12.','Java ile geliştirdiğim Android hedef planlayıcısı. Depolama izniyle ilgili çökme hatasını giderdim ve uygulama bildirim dosyasını Android 12 için güncelledim.'),
  item('apps','Risy DAO','Risy-DAO','Polygon smart contracts for token governance. My work included the initial deployment and tests.','Polygon üzerinde token tabanlı yönetişim sözleşmeleri. İlk dağıtımda ve testlerde çalıştım.'),
  item('apps','Engulf Indicator','Engulf-Indicator','A Pine Script indicator for spotting engulfing candles.','Yutan mum formasyonlarını işaretleyen Pine Script göstergesi.'),
  item('apps','Dynamic Non-Binary Grid Bot','DynamicNonBinaryGridBotStrategy','An experimental Solidity grid strategy for Uniswap V3.','Uniswap V3 için Solidity ile yazılmış deneysel bir ızgara stratejisi.'),
  item('play','Halloween: Horror Well 3D',horror,'A Unity game I published on Google Play, including the 3D models, graphics and in-app purchases. Now archived.','3B modellerini, grafiklerini ve uygulama içi satın alma sistemini de hazırladığım Unity oyunu. Google Play yayını sona erdi.'),
  item('play','LifeEngine',life,'Merged contribution. I added Perlin noise to generate organic walls in the simulation.','Kabul edilen katkı. Simülasyonda doğal görünümlü duvarlar üretmek için Perlin gürültüsü ekledim.'),
  item('play','LifeEngine Extended',extended,'Merged contribution. I extended world events with multiplication and division controls.','Kabul edilen katkı. Dünya olaylarına çarpma ve bölme seçenekleri ekledim.'),
  item('more','Paper Search MCP','paper-search-mcp/commit/dcb0f70','Fork patch. I fixed how the Zenodo and HAL connectors preserve author lists.','Çataldaki düzeltme. Zenodo ve HAL bağlayıcılarının yazar listelerini korumasını sağladım.'),
  ...from(TOOLS,'more'),
  ...prototypes
];

export function projectUrl(project,lang) {
  if (!project.page) return project.url;
  return routes[project.page][lang] + (project.fragment ? '#'+project.fragment : '');
}
