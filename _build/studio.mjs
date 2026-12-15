// Original public previews from Cahit Karahan's CGTrader listings, published 20 September 2021.
export const shop = 'https://www.cgtrader.com/designers/omgdev';
export const trades = 'https://www.r10.net/profil/153056-omgdev.html';
const listing = 'https://www.r10.net/wordpress-eklentileri/3446857-woocommerce-icin-stokta-olmayan-urunleri-yari-seffaf-gosterme-eklentisi.html';
const img = name => '/assets/img/studio/'+name+(name==='mixer'?'.webp':'.jpg');

const models = [
  {
    id:'ship', name:['Viking ship','Viking gemisi'], polygons:11719,
    url:'https://www.cgtrader.com/3d-models/vehicle/military-vehicle/low-poly-detailed-viking-ship-with-uhd-textures-for-sea-games',
    copy:['I laid out the hull and oars on a UV map with no overlapping faces. An artist can repaint one plank without changing the wood on the other side of the ship.',
      'Gövdeyi ve kürekleri UV haritasına yüzeyler çakışmayacak şekilde yerleştirdim. Böylece bir sanatçı tek bir tahtayı boyadığında geminin diğer yanındaki ahşap değişmiyor.'],
    detail:['I included the UV layout and separate maps for colour, height, normals, roughness and metallic surfaces.',
      'Pakete UV şablonunu, renk, yükseklik, normal, pürüzlülük ve metaliklik haritalarını ekledim.'],
    views:[['ship','Hull','Gövde'],['ship-plan','Top view','Üstten'],['ship-bow','Carving','Oyma'],['ship-uv','UV layout','UV açılımı']]
  },
  {
    id:'castle', name:['Medieval castle','Orta Çağ kalesi'], polygons:41722,
    url:'https://www.cgtrader.com/3d-models/military/other/low-poly-detailed-middle-age-medieval-castle-for-strategy-games',
    copy:['A strategy player needs to read the castle from above. At ground level, the bridge, gate and towers have to make sense at human scale. I built the model for both views.',
      'Strateji oyununda kaleye yukarıdan bakınca girişin nerede olduğu anlaşılmalı. Köprüye indiğinde ise kapının ve kulelerin ölçeği inandırıcı olmalı. Kaleyi iki açıdan da düşünerek modelledim.'],
    detail:['Switch to the wireframe to see how I built the arches and roofs. I included the UV layout for artists who want to replace the stone texture.',
      'Kemerleri ve çatıları nasıl kurduğumu tel kafeste görebilirsin. Taş dokusunu değiştirmek isteyenler için UV şablonunu da teslim paketine ekledim.'],
    views:[['castle','Overview','Genel'],['castle-gate','Gate','Giriş'],['castle-roof','Roof mesh','Çatı ağı'],['castle-wire','Wireframe','Tel kafes']]
  },
  {
    id:'mixer', name:['Kitchen blender','Mutfak blenderı'], polygons:8115,
    url:'https://www.cgtrader.com/3d-models/household/kitchenware/low-poly-detailed-pink-blender-for-kitchen-games-and-animations',
    copy:['A set designer can drop a single object onto a kitchen counter. An animator needs to move the parts independently. I delivered both versions.',
      'Bir mutfak sahnesi kuran tasarımcı modeli tek parça hâlinde tezgâha yerleştirmek ister. Animatörün ise parçaları ayrı ayrı hareket ettirmesi gerekir. İki sürümü de hazırladım.'],
    detail:['The OBJ contains a single mesh. In the Blender file the parts stay separate and editable, with materials already assigned.',
      'OBJ dosyasında tek bir ağ var. Blender dosyasında parçaları ayrı ve düzenlenebilir bıraktım, malzemelerini de atadım.'],
    views:[['mixer','Render','Render'],['mixer-wire','Wireframe','Tel kafes'],['mixer-clay','Form','Form']]
  }
];

const plugin = {
  id:'stock', name:['WooCommerce stock visibility','WooCommerce stok görünümü'], url:listing,
  copy:['I built a WordPress plugin that fades sold-out products in a WooCommerce catalogue, keeping them visible while drawing attention to available items.',
    'WooCommerce kataloğunda tükenen ürünleri silmeden geri plana alan bir WordPress eklentisi yazdım. Stoktaki ürünler ilk bakışta ayırt edilebiliyor.']
};

export const studioEntries = [...models,plugin].map(p=>({
  group:p===plugin?'apps':'design', name:p.name[0], localized:p.name[1], page:'studio', fragment:p.id,
  url:p.url, source:p===plugin?'R10':'CGTrader', year:p===plugin?'2022':'2021',
  d:{en:p.copy[0],tr:p.copy[1]}
}));

export function preview({t},url,arrow) {
  return `<a class="studio-invite" href="${url}">
    <div><span class="kicker">Blender · WooCommerce</span>
    <h3>${t('From my freelance archive','Freelance arşivimden')} ${arrow}</h3>
    <p>${t('Three of the seven models I published on CGTrader, a plugin I built for online shops and my trade history on R10.',
    'CGTrader’da yayımladığım yedi modelden üçü, mağazalar için yazdığım bir eklenti ve R10’daki ticaret geçmişim.')}</p></div>
    <img loading="lazy" width="960" height="540" src="${img('ship-side')}" alt="${t('Side view of my Viking ship','Modellediğim Viking gemisinin yandan görünüşü')}">
  </a>`;
}

export function studioContent({t,htmlLang:lang}, {link,arrow,mail,archive}) {
  const title=t('Freelance work','Bağımsız işler');
  const description=t('Three commercial Blender models, a WooCommerce plugin and my freelance track record on R10. Explore the original renders and try the stock display.',
    'Blender’da hazırladığım üç ticari model, WooCommerce eklentim ve R10’daki ticaret geçmişim. Özgün görselleri incele, stok görünümünü dene.');
  const views = p=>p.views.map(([file,en,tr])=>[img(file),t(en,tr)]);
  const modelsHTML=models.map((p,i)=>{
    const name=t(...p.name), frames=views(p);
    return `<article id="${p.id}" class="study">
      <figure data-gallery>
        <div class="render"><img loading="lazy" width="960" height="540" src="${frames[0][0]}" alt="${name} · ${frames[0][1]}"></div>
        <figcaption><div class="angles" role="group" aria-label="${name}">
          ${frames.map(([src,view],j)=>`<a href="${src}" data-alt="${name} · ${view}" ${j===0?'aria-current="true"':''}>${view}</a>`).join('')}
        </div><a class="full-view" href="${frames[0][0]}" aria-label="${t('Open image','Görseli aç')} · ${name}">${arrow}</a></figcaption>
      </figure>
      <div><span class="kicker">0${i+1} / Blender · Cycles</span><h2>${name}<em>.</em></h2>
        <div class="mesh-spec">${p.polygons.toLocaleString(lang==='tr'?'tr-TR':'en-US')} ${t('polygons','poligon')} · BLEND / FBX / glTF</div>
        <p>${t(...p.copy)}</p><p>${t(...p.detail)}</p>
        <div class="links">${link(p.url,t('View on CGTrader','CGTrader’da incele'),'textlink',arrow)}</div>
      </div></article>`;
  }).join('');
  const content=`<div class="wrap section studio-body">
    <header class="history-head"><div>
      <a class="kicker" href="${archive}">${t('Project archive','Proje arşivi')} / 2021–23</a>
      <h1>${title}<em>.</em></h1>
      <p class="lead">${t('Making games taught me Blender. Selling models taught me to think about the next person who would open the file.',
        'Blender’ı oyun yaparken öğrendim. Modellerimi satmaya başlayınca her dosyayı başka bir sanatçının nasıl kullanacağını düşünerek hazırladım.')}</p>
      <div class="links">${link('#ship',t('Inspect the models','Modelleri incele'))}${link('#stock',t('Try the stock display','Stok örneğini dene'))}</div>
    </div><img width="960" height="540" src="${img('ship-side')}" fetchpriority="high" alt="${t('Viking ship in profile','Viking gemisinin yandan görünüşü')}"></header>
    <div class="ledger">
      ${link(shop,t('7 models on CGTrader · 6 earned revenue','CGTrader’da 7 model · 6’sından gelir elde ettim'),'textlink',arrow)}
      ${link(trades,t('10 positive trade ratings on R10','R10’da 10 olumlu ticaret bildirimi'),'textlink',arrow)}
    </div>
    ${modelsHTML}
    <article class="study inventory" id="stock"><div>
      <span class="kicker">04 / WooCommerce · ${t('November 2022','Kasım 2022')}</span>
      <h2>${t('Sold out, still visible','Tükendi, hâlâ vitrinde')}<em>.</em></h2>
      <p>${t(...plugin.copy)}</p>
      <p>${t('I offered installation and revisions with the plugin. Try the effect here using my models as sample products. The stock labels are fictional.',
        'Eklentiyi kurulum ve revizyonla birlikte sundum. Etkisini burada kendi modellerimle hazırladığım örnek vitrinde deneyebilirsin. Stok bilgileri temsilî.')}</p>
      <div class="links">${link(listing,t('Original listing on R10','R10’daki ilk ilan'),'textlink',arrow)}</div>
    </div><div class="shelf">
      <label><input type="checkbox" role="switch" checked> ${t('Fade sold-out items','Tükenen ürünleri soluk göster')}</label>
      <div>${models.map((p,i)=>`<figure class="${i===1?'sold':''}"><img loading="lazy" src="${img(p.id)}" width="320" height="180" alt=""><figcaption>${t(...p.name)}<small>${i===1?t('Sold out','Tükendi'):t('In stock','Stokta')}</small></figcaption></figure>`).join('')}</div>
      <p>${t('Recreated interface · No live store connection','Arayüz canlandırması · Gerçek mağazaya bağlı değil')}</p>
    </div></article>
    <aside class="trade-note"><div>
      <span class="kicker">R10.net · 2021–2023</span><h2>${t('After delivery','Teslimden sonra')}<em>.</em></h2>
      <p>${t('My R10 profile has ten positive trade ratings. They cover several kinds of transactions, including WooCommerce work, a script delivery and smart contract development.',
        'R10 profilimde farklı işlemler için aldığım 10 olumlu ticaret bildirimi var. Aralarında WooCommerce işi, bir betik teslimi ve akıllı sözleşme geliştirme hizmeti de bulunuyor.')}</p>
      <div class="links">${link(trades,t('Read the ratings','Bildirimleri oku'),'textlink',arrow)}</div>
    </div><div>
      <h3>${t('What needs finishing?','Neyi tamamlayalım?')}</h3>
      <p>${t('A screenshot or a short description is enough to start. Tell me what a customer should be able to do and where they get stuck.',
        'Başlamak için bir ekran görüntüsü veya kısa bir açıklama yeter. Müşterin ne yapabilmeli, şu anda nerede takılıyor?')}</p>
      <div class="ctas">${link(mail(t('Project enquiry','Proje talebi'),t('I’m building…\nA customer should be able to…\nRight now…','Projem…\nMüşterimin yapabilmesini istediğim şey…\nŞu anda…')),t('Tell me about your project','Projeni anlat'),'btn hot',arrow)}</div>
    </div></aside>
  </div>`;
  return {title:t('Blender models and WooCommerce freelance work','Blender modelleri ve WooCommerce çalışmaları'),description,content,
    entity:{'@type':'ItemList',itemListElement:[...models,plugin].map((p,i)=>({'@type':'ListItem',position:i+1,name:t(...p.name),url:p.url}))}};
}
