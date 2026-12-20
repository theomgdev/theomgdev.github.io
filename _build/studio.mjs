// Original public previews from Cahit Karahan's CGTrader listings, published 20 September 2021.
export const shop = 'https://www.cgtrader.com/designers/omgdev';
export const itch = 'https://theomgdev.itch.io';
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

const packs = [
  ['roadside-48','Roadside 48',
    'Two animated tow trucks, a garage with Turkish and English signs and a staged dusk scene. Inspect the cabin and recovery gear.',
    'İki animasyonlu çekici, Türkçe ve İngilizce tabelalı bir servis ve bir akşam sahnesi. Kabine ve vinç mekanizmasına yakından bak.'],
  ['first-ember','First Ember',
    '204 models for a lakeside village, three levels of detail each. I built an offline 3D atlas and a bilingual gathering game to explore them.',
    'Göl kıyısında bir köy için her biri üç ayrıntı seviyesinde 204 model. Modelleri keşfetmek için çevrimdışı bir 3B atlas ve iki dilli bir toplama oyunu yazdım.'],
  ['camp-at-dusk','Camp at Dusk',
    'Six free props from First Ember. Try the campfire, pitcher and woven basket in your own engine with textures embedded in each GLB.',
    'First Ember’dan altı ücretsiz kamp modeli. Kamp ateşini, testiyi ve örgü sepeti kendi oyun motorunda dene. Dokular GLB dosyalarına gömülü.']
].map(([fragment,name,en,tr])=>({group:'design',page:'studio',fragment,name,url:itch+'/'+fragment,source:'itch.io',year:'2026',d:{en,tr}}));

const archiveEntries = [...models,plugin].map(p=>({
  group:p===plugin?'apps':'design', name:p.name[0], localized:p.name[1], page:'studio', fragment:p.id,
  url:p.url, source:p===plugin?'R10':'CGTrader', year:p===plugin?'2022':'2021',
  d:{en:p.copy[0],tr:p.copy[1]}
}));
export const studioEntries = [...packs,...archiveEntries];

const shots = [
  ['roadside','Dusk','Akşam','One tow truck by the pump and another in the garage at dusk','Akşamüstü Kıyı 48’de iki çekici, biri pompanın yanında, diğeri serviste'],
  ['azade','Azade','Azade','Teal crew cab with a timber roof rack','Ahşap tavan bagajlı, turkuaz çift kabinli çekici'],
  ['cab','Cab','Kabin','The worn dashboard and gauges behind the steering wheel','Direksiyonun ardındaki göstergeler ve aşınmış ön panel'],
  ['winch','Karaca','Karaca','Winch, cable and hook on a weathered red tow truck','Kırmızı çekicinin vinci, halatı ve kancası'],
  ['service','Garage','Servis','Kıyı 48 workshop with a tool wall and compressor','Kıyı 48’in alet panosu ve kompresörü']
];

function cameras(t) {
  return `<fieldset class="camera-roll">
    <legend class="sr">${t('Roadside 48 camera','Roadside 48 kamerası')}</legend>
${shots.map(([src,en,tr,altEn,altTr],i)=>`
      <input class="sr" type="radio" name="camera" id="cam-${src}" value="${src}" ${i===0?'checked':''}>
      <label for="cam-${src}"><img src="/assets/studio/${src}-thumb.webp" alt="" width="240" height="150">${t(en,tr)}</label>
      <img class="camera-view" src="/assets/studio/${src}.webp" alt="${t(altEn,altTr)}" width="1600" height="1000" ${i===0?'fetchpriority="high"':'loading="lazy"'}>`).join('')}
  </fieldset>`;
}

export function preview({t},url,arrow) {
  return `<a class="studio-invite studio-window" href="${url}">
    <div><span class="kicker">Blender · Python · itch.io</span>
    <h3>${t('Inside my 3D studio','3B atölyemden')} ${arrow}</h3>
    <p>${t('Step inside a Turkish roadside garage, explore the 204 models behind a lakeside village or take six free props into your own game.',
    'Kıyı 48’in kapısından içeri gir, göl köyünü oluşturan 204 modeli keşfet ya da altı ücretsiz kamp modelini kendi oyununda dene.')}</p></div>
    <img loading="lazy" width="800" height="500" src="/assets/studio/roadside-800.webp" alt="${t(shots[0][3],shots[0][4])}">
  </a>`;
}

export function studioContent({t,htmlLang:lang}, {link,arrow,mail,archive}) {
  const title=t('3D studio','3B atölyem');
  const description=t('Explore Roadside 48 and First Ember, download six free camping props on itch.io and inspect my Blender models, wireframes and freelance work.',
    'Roadside 48 ve First Ember’ı keşfet, itch.io’dan altı ücretsiz kamp modeli indir. Blender modellerimi, tel kafesleri ve bağımsız işlerimi incele.');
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
        <div class="links">${link(p.url,'CGTrader','textlink',arrow)}${link(itch+'/'+['viking-longship','medieval-castle','pink-kitchen-blender'][i],'itch.io','textlink',arrow)}</div>
      </div></article>`;
  }).join('');
  const content=`<div class="wrap section studio-body" id="assets">
    <header class="history-head studio-hero"><div>
      <a class="kicker" href="${archive}">${t('Project archive','Proje arşivi')} / 2021–26</a>
      <h1>${title}<em>.</em></h1>
      <p class="lead">${t('Making games taught me Blender. Selling models taught me to think about the next person who would open the file.',
        'Blender’ı oyun yaparken öğrendim. Modellerimi satmaya başlayınca her dosyayı başka bir sanatçının nasıl kullanacağını düşünerek hazırladım.')}</p>
      <div class="links">${link(packs[2].url,t('Free camping props','Ücretsiz kamp seti'),'btn hot',arrow)}
      ${link(itch,'itch.io','textlink',arrow)}
      ${link(shop,'CGTrader','textlink',arrow)}</div>
      <div class="links">${link('#roadside-48','Roadside 48')}${link('#first-ember','First Ember')}${link('#classics',t('Classics','Klasikler'))}${link('#stock','WooCommerce')}</div>
    </div>${cameras(t)}</header>
    <section id="roadside-48" class="studio-road">
      <div>
        <span class="kicker">Blender · Python / 2026</span>
        <h2>Roadside 48<em>.</em></h2>
        <p>${t('The last truck is back. The paint on the door has worn through. Someone left the lights on in the garage. I wanted one still frame to tell you how this place spends its days.',
        'Son çekici de döndü. Kapının boyası yer yer dökülmüş. Biri servisin ışıklarını açık bırakmış. Tek kareyle burada bir günün nasıl geçtiğini anlatmak istedim.')}</p>
        <p>${t('I staged the pair for this shot and built separate animated scenes for close-ups. For real-time use, plan to simplify the meshes first.',
        'Bu kare için iki çekiciyi birlikte sahneledim. Yakın çekimler için ayrı animasyonlu sahneler hazırladım. Gerçek zamanlı kullanımda önce modelleri hafifletmek gerekiyor.')}</p>
        <div class="links">${link(packs[0].url,t('Get the scene','Sahneyi edin'),'textlink',arrow)}${link('https://www.youtube.com/watch?v=WCe09R_GWCw',t('Watch the trailer','Fragmanı izle'),'textlink',arrow)}</div>
      </div>
      <div class="studio-parts">${[
        ['azade-48','Azade 48',t('1,758 editable parts and a second GLB with blank doors for your own lettering.','1.758 düzenlenebilir parça ve kapılarına kendi yazını ekleyebileceğin ikinci bir GLB dosyası.')],
        ['karaca-48','Karaca 48',t('Follow the winch as it winds the cable. Both trucks have animated wheels, doors and hooks.','Halatın tambura sarılışını izle. İki çekicide de tekerlekler, kapılar ve kanca hareketli.')],
        ['coast-48',t('Coast 48','Kıyı 48'),t('Lift the roof for an overhead shot of the workshop. I made both Turkish and English signs.','Atölyeyi tepeden çekmek için çatıyı kaldır. Tabelaları hem Türkçe hem İngilizce hazırladım.')]
      ].map(([slug,name,copy])=>`<a href="${itch}/${slug}"><strong>${name} ${arrow}</strong><span>${copy}</span></a>`).join('')}</div>
    </section>
    <section id="first-ember" class="studio-ember">
      <img loading="lazy" width="1600" height="1000" src="/assets/studio/ember.webp" alt="${t('Timber lodge, small boats and moorings in a forest cove','Orman kıyısındaki koyda ahşap ev, tekneler ve iskeleler')}">
      <div>
        <span class="kicker">204 ${t('models','model')} · 3 LOD · 612 GLB</span>
        <h2>First Ember<em>.</em></h2>
        <p>${t('How do you show a player that they just made a pick? I modelled the cedar haft, grip and bronze head separately, then made a finished pick they can hold.',
        'Oyuncuya kazmayı kendi yaptığını nasıl hissettirirsin? Sedir ağacından sapı, sargıyı ve bronz başlığı ayrı ayrı modelledim. Sonra eline alabileceği kazmayı birleştirdim.')}</p>
        <p>${t('I built an offline WebGL atlas to inspect the wireframes and choose a level of detail for each model. A short gathering game in English and Turkish lets you walk through the village at player height.',
        'Tel kafesleri incelemek ve her modelin ayrıntı seviyesini seçmek için çevrimdışı çalışan bir WebGL atlası yazdım. Türkçe ve İngilizce oynanabilen kısa bir toplama görevinde köyü oyuncunun gözünden gezebilirsin.')}</p>
        <div class="links">${link(packs[1].url,t('First Ember on itch.io','itch.io’da incele'),'textlink',arrow)}
        ${link('https://www.cgtrader.com/3d-models/exterior/historic-exterior/primal-survival-village-and-crafting-kit-204-assets-first-ember',t('First Ember on CGTrader','CGTrader’da incele'),'textlink',arrow)}</div>
      </div>
    </section>
    <aside class="studio-camp" id="camp-at-dusk">
      <img loading="lazy" width="640" height="508" src="/assets/studio/camp.webp" alt="${t('Campfire, logs, blanket, stool, basket and pitcher','Kamp ateşi, odunlar, battaniye, tabure, sepet ve testi')}">
      <div><h3>Camp at Dusk<em>.</em></h3>
      <p>${t('Try six props from First Ember in your own engine. Each comes in three levels of detail with embedded textures. Free for personal and commercial projects.',
      'First Ember’dan altı modeli kendi oyun motorunda dene. Her model üç ayrıntı seviyesi ve gömülü dokularla geliyor. Kişisel ve ticari projelerde ücretsiz.')}</p></div>
      ${link(packs[2].url,t('Free on itch.io','itch.io’dan ücretsiz indir'),'btn hot',arrow)}
    </aside>
    <div class="studio-credit">
      <p>${t('I built both collections in Blender with AI-assisted Python scripts for geometry and materials. The images above are renders of the actual models.',
      'İki koleksiyonu da Blender’da hazırladım. Geometri ve malzemeler için yapay zekâ desteğiyle Python betikleri yazdım. Yukarıdaki görselleri modellerin kendisinden aldım.')}</p>
      ${link(mail(t('Custom 3D work','Özel 3B çalışma'),t('I need a model or scene for…\nThe target engine or renderer is…\nMy reference is…','Modeli veya sahneyi şu amaçla kullanacağım…\nKullandığım oyun ya da render motoru…\nGörsel referansım…')),t('Discuss a custom build','Özel model talep et'),'textlink',arrow)}
    </div>
    <div class="studio-classics" id="classics">
      <span class="kicker">${t('Freelance archive','Bağımsız işlerim')} / 2021–23</span>
      <h2>${t('Five years later','Beş yıl sonra')}<em>.</em></h2>
      <p>${t('In 2021 I modelled these seven pieces by hand in Blender and published them on CGTrader. I’ve brought them all to itch.io. Here are three you can inspect from several angles.',
        '2021’de bu yedi modeli Blender’da elle hazırlayıp CGTrader’da yayımladım. Yedisini de itch.io’ya taşıdım. Üçünü burada farklı açılardan inceleyebilirsin.')}</p>
    </div>
    <div class="ledger">
      ${link(shop,t('Six of my first seven CGTrader models sold','CGTrader’daki ilk yedi modelimden altısı satıldı'),'textlink',arrow)}
      ${link(trades,t('10 positive trade ratings on R10','R10’da 10 olumlu ticaret bildirimi'),'textlink',arrow)}
    </div>
    ${modelsHTML}
    <aside class="studio-shelf">
      <span class="kicker">${t('More from 2021 on itch.io','2021 koleksiyonunun devamı · itch.io')}</span>
      <div>${[
        ['primal-stone-axe',t('Stone axe','Taş balta')],
        ['zulfiqar',t('Zulfiqar','Zülfikar')],
        ['f16-jet','F-16'],
        ['geometric-ornament',t('Desk sculpture','Masa heykeli')]
      ].map(([slug,name])=>`<a href="${itch}/${slug}"><img loading="lazy" width="560" height="373" src="/assets/studio/${slug}.webp" alt=""><span>${name} ${arrow}</span></a>`).join('')}</div>
    </aside>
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
  return {title:t('3D studio · Blender models, game assets and freelance work','3B atölyem · Blender modelleri, oyun içerikleri ve bağımsız işler'),description,content,
    entity:{'@type':'ItemList',itemListElement:studioEntries.map((p,i)=>({'@type':'ListItem',position:i+1,name:t(p.name,p.localized||p.name),url:p.url}))}};
}
