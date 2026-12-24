import { projects, projectUrl, demoUrl, routes } from './projects.mjs';

const groups = {
  all: ['All', 'Tümü'],
  models: ['AI & automation', 'Yapay zekâ ve otomasyon'],
  games: ['Games & simulations', 'Oyun ve simülasyon'],
  papers: ['Experiments', 'Deneyler'],
  tools: ['Tools', 'Araçlar'],
  charts: ['Charts', 'Grafikler'],
};

// Use the repository name as the key. One practical first step per demo.
const order = [
  ['koz','games','KÖZ',
    'Open beta. Choose “Come to the Fire” and head out for your first hunt. Can you earn enough for your first +1 at the forge? Free, no sign-up.',
    'Açık beta. “Ateşe Yaklaş”ı seç ve ilk avına çık. Demircide ilk +1 için gereken altını toplayabilecek misin? Ücretsiz, kayıt gerekmiyor.'],
  ['sancak','games','Sancak',
    'Choose English (beta) on the title screen. Start a campaign, pick a port and see what’s worth trading across the sea. 18+.',
    'Orta Çağ Anadolu’sundan esinlenen bir dünyada sefere çık. Bir liman seç ve hangi malları denizaşırı taşımaya değeceğine bak. 18+.'],
  ['Argus-Second-Eye','tools','Argus Second Eye',
    'Which address did sync.exe reach at 14:30? Switch to “Now” to see what a live query misses. This example uses sample data. No Windows installation needed.',
    'sync.exe saat 14.30’da hangi adrese bağlandı? “Şu an”a geçip canlı sorgunun neyi kaçırdığını gör. Örnek verilerle çalışır, kurulum gerekmez.'],
  ['basira','models','Basira',
    'Pause the conveyor. Switch from locating a box to reading its label with OCR. This simulation shows what a Python script sees.',
    'Bandı durdur. Kutunun konumunu bulduktan sonra OCR’a geçip etiketini oku. Bu simülasyon bir Python betiğinin ne gördüğünü gösteriyor.'],
  ['who-put-this-here','papers','Who Put This Here?',
    'Would you allow a photo in the gallery? Decide before you see how a model responded with and without the reason for the rule.',
    'Müzede fotoğraf çekilmesine izin verir miydin? Önce sen karar ver. Sonra kuralın gerekçesini öğrenince modelin kararı nasıl değişmiş, bak.'],
  ['Charlie7','models','Charlie7',
    'Train a language model on Shakespeare. Click a letter it wrote to see which other letters it considered.',
    'Modeli Shakespeare metinleriyle eğit. Yazdığı bir harfe tıkla ve başka hangi harflere ne kadar olasılık verdiğini gör.'],
  ['OdyssNet','models','OdyssNet',
    'Draw a messy seven. Replay ten steps and watch the network change its guess.',
    'Biraz yamuk bir yedi çiz. On adımı tekrar oynat ve sinir ağının tahmininin nasıl değiştiğine bak.'],
  ['The_Key','tools','The Key',
    'Try the book example in the goal builder. Change the first step and copy the plan before leaving the page.',
    'Hedef oluşturucuda kitap örneğini aç. İlk adımı kendine göre değiştir ve çıkmadan önce planını kopyala.'],
  ['llm-edge-bench','models','LLM Edge Bench',
    'Follow a wrong answer through the Arithmetic Ladder. Inspect the retry path before connecting a model.',
    'Arithmetic Ladder örneğinde yanlış bir yanıtın izini sür. Model bağlamadan önce yeniden deneme yolunu incele.'],
  ['AlienLifeEngine','games','Alien Life Engine',
    'Zoom into the first colony. Drop food nearby, then use Inspect to see how an organism is built.',
    'İlk koloniye yaklaş. Yakınına besin bırak, sonra inceleme aracıyla bir canlının hangi hücrelerden oluştuğuna bak.'],
  ['UTI','papers','UTI',
    'Change the network size from 100 to 800. Compare the longest sequence each learning rule could replay.',
    'Ağın boyutunu 100’den 800’e çıkar. İki öğrenme kuralının hatırlayabildiği en uzun dizileri karşılaştır.'],
  ['EMNS','papers','EMNS',
    'Run the ghost test. See whether weights with no effect on predictions also develop resistance to mutation.',
    'Hayalet deneyini çalıştır. Tahminlere etkisi olmayan ağırlıklar da mutasyona direnç kazanıyor mu?'],
  ['sample-ol','tools','BaşarSoft OL',
    'Drop a GeoJSON file on the map or save the sample route. In Records, choose the pencil, drag a point and watch the distance change. Save or discard your edits.',
    'Haritaya bir GeoJSON dosyası bırak veya örnek rotayı kaydet. Kayıtlar’da kaleme basıp bir noktayı sürükle. Mesafenin nasıl değiştiğini izle. Değişikliği kaydet ya da vazgeç.'],
  ['WebRTC-Sunucusuz-Chat','tools','WebRTC · P2P Chat',
    'Open the page on two devices. Pair them using the QR codes and send a message between browsers. Turkish interface.',
    'Sayfayı iki cihazda aç. Karekodlarla eşleştir ve tarayıcılar arasında bir mesaj gönder.'],
  ['Trade-Evo-Lab','charts','Trade Evo Lab',
    'Select a candlestick. Find its opening and closing prices in the table, then download the 15 simulated periods.',
    'Bir mum seç. Tabloda açılış ve kapanış değerlerini bul, sonra 15 örnek dönemi CSV olarak indir.'],
  ['DollarBars','charts','DollarBars',
    'Compare 1× and 5× candles in the same market. Press G to open Growth Compass and see how much of the simulated portfolio stays in cash.',
    'Aynı piyasada 1× ve 5× mumları karşılaştır. G tuşuyla Growth Compass’ı açıp sanal portföyün ne kadarının nakitte kaldığını incele.'],
];

const demos = projects.filter(p=>p.demo);
export const demoCount = demos.length;
const byPath = new Map(demos.map(p=>[p.url ? new URL(p.url).pathname.split('/').pop() : p.page,p]));
if (new Set(order.map(row=>row[0])).size !== demoCount || order.length !== demoCount)
  throw Error('Add each live project to the demo index once.');

export function gallery(L,{layout,link,arrow,vimg,ver,mail}) {
  const {t,htmlLang:lang} = L;
  const entries=[];
  const cards = order.map(([id,group,name,en,tr],i)=>{
    const p=byPath.get(id);
    if (!p) throw Error('Unknown demo '+id);
    const url=demoUrl(p,lang);
    const localized=lang==='tr' && (p.sample||p.page==='research'||['koz','sancak','Charlie7','The_Key','OdyssNet','sample-ol'].includes(id));
    const shot=vimg('/assets/img/demos/'+id+(localized?'-tr':'')+'.jpg');
    const action=p.sample?t('Try example','Örneği dene'):['sancak','koz'].includes(id)?t('Play','Oyna'):t('Open demo','Demoyu aç');
    entries.push({'@type':'ListItem',position:i+1,name,url});
    return `<article id="${id}" data-topic="${group}">
      <a class="screen" href="${url}" aria-label="${action} · ${name}">
        <img src="${shot}" width="1280" height="720" alt="" ${i<2?'':'loading="lazy"'} decoding="async">
      </a>
      <div class="demo-label"><span>${t(...groups[group])}</span>
      <button type="button" data-enlarge hidden aria-label="${t('Enlarge screenshot','Görüntüyü büyüt')} · ${name}">${t('Enlarge','Büyüt')} <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 7V2h5M9 2h5v5M14 9v5H9M7 14H2V9" stroke="currentColor" stroke-width="1.5" fill="none"/></svg></button></div>
      <h2><a href="${url}">${name}</a></h2>
      <p>${t(en,tr)}</p>
      <div class="links">${link(url,action,'textlink',arrow)}${p.sample?link(projectUrl(p,lang),t('Windows app','Windows uygulaması')):p.page?link(projectUrl(p,lang),t('Story','Ayrıntılar')):''}${p.url?link(p.url,'GitHub','textlink',arrow):''}</div>
    </article>`;
  }).join('');
  const title=t('Live demos','Canlı demolar');
  const description=t('Try my browser games, AI experiments, maps and charts. I picked one thing to try in each project so you can go straight to the part that interests you.',
    'Oyunlarımı, yapay zekâ deneylerimi, haritaları ve grafikleri tarayıcıda dene. İlgini çeken yere hemen geçebilmen için her projeden bir küçük deneme seçtim.');
  const body=`<div class="wrap demo-index">
    <div class="demo-head"><div><div class="kicker">Cahit Karahan</div>
      <h1>${title}</h1></div>
      <div><p>${t('Play KÖZ, draw a seven for OdyssNet or teach Charlie7 to write. Pick a screenshot to try the project in your browser.',
      'KÖZ’de ilk avına çık, OdyssNet’e bir yedi çiz ya da Charlie7’ye yazmayı öğret. İstediğin projeyi tarayıcıda denemek için görsele dokun.')}</p>
      ${link(routes.projects[lang],t('All projects','Tüm projeler')+' ('+projects.length+')')}</div></div>
    <nav class="demo-nav" aria-label="${t('Filter demos','Demoları süz')}" hidden>
    ${Object.entries(groups).map(([id,label])=>`<button type="button" data-topic-button="${id}" aria-pressed="${id==='all'}">${t(...label)}</button>`).join('')}
    <output aria-live="polite"></output></nav>
    <div class="demo-grid">${cards}</div>
    <aside class="demo-end"><h2>${t('What are you building?','Sen ne geliştiriyorsun?')}</h2>
    ${link(mail(t('A project to discuss','Bir proje hakkında'), t('I’m building…\nThe part I’m stuck on is…','Geliştirdiğim proje…\nTakıldığım yer…')),t('Tell me about it','Projeni anlat'),'btn hot',arrow)}</aside>
    <dialog class="demo-viewer" aria-labelledby="shot-title">
      <div><h2 id="shot-title" aria-live="polite"></h2><button class="close-shot" type="button" autofocus aria-label="${t('Close','Kapat')}">×</button></div>
      <img width="1280" height="720" alt="${t('Project screenshot','Proje ekran görüntüsü')}">
      <div><button data-step="-1" aria-label="${t('Previous demo','Önceki demo')}">←</button>
       <button data-step="1" aria-label="${t('Next demo','Sonraki demo')}">→</button>
       <a class="textlink">${t('Open demo','Demoyu aç')} ${arrow}</a></div>
    </dialog>
    <script defer src="/assets/demos.js?v=${ver('assets/demos.js')}"></script>
  </div>`;
  return layout(L,'demos',title+' | Cahit Karahan',description,body,{'@type':'ItemList',name:title,itemListElement:entries});
}
