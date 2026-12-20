import { SITE } from './content.mjs';
import { routes, life, extended, horror } from './projects.mjs';
import { altigen, websup, keyFix } from './early.mjs';

export function desk(t) {
  return `<img class="atlas" width="1536" height="1024" src="/assets/img/desk.webp"
    srcset="/assets/img/desk-sm.webp 810w, /assets/img/desk.webp 1536w"
    sizes="(max-width: 760px) 90vw, 51vw" fetchpriority="high"
    alt="${t('Illustration of a game on a CRT monitor, a notebook and a glass of tea','Tüplü monitörde bir oyun, masada bir defter ve bir bardak çay çizimi')}">`;
}

export function atlas(t) {
  return `<img class="atlas" width="1600" height="667" src="/assets/img/atlas.webp"
    srcset="/assets/img/atlas-sm.webp 820w, /assets/img/atlas.webp 1600w"
    sizes="(max-width: 760px) 90vw, 51vw"
    fetchpriority="high" alt="${t('Illustration of an old town rising from a street atlas beside a phone','Bir telefonun yanında, atlasın sayfalarından yükselen tarihi kent çizimi')}">`;
}

export function chapters({t,htmlLang:lang}) {
  const profile=[SITE.linkedin,t('Project list on LinkedIn','LinkedIn’deki proje listesi')];
  return [
    ['origins',t('Age 12 → 2015','12 yaş → 2015'),t('A world that moved','Hareket eden bir dünya'),
      t('I was 12 when I made “8 scrolling full” in Scratch. I wanted to know how a game keeps moving when you reach the edge of the screen. That became my way of learning. Pick something I want to see working, then figure out every missing piece.','12 yaşımda Scratch’te “8 scrolling full” adında bir oyun yaptım. Karakter ekranın kenarına geldiğinde dünyanın nasıl kaymaya devam ettiğini merak ediyordum. Öğrenme biçimim orada şekillendi. Önce çalıştığını görmek istediğim bir şey seçiyorum. Sonra eksik parçaları tek tek öğreniyorum.'),
      t('In 2015 I helped build Engelsiz Platform for children with hearing loss in Konya. A few years later I ran volunteer programming sessions for about 20 people. We started with C and C++, then moved into C#, Unity and Blender.','2015’te Konya’da işitme engelli çocuklar için Engelsiz Platform’un geliştirilmesine katkı verdim. Birkaç yıl sonra yaklaşık 20 kişilik bir gruba gönüllü programlama dersleri verdim. C ve C++ ile başladık, ardından C#, Unity ve Blender’a geçtik.'),[]],
    ['freelance',t('Early freelance work','İlk serbest işler'),t('Who updates the site tomorrow?','Yarın siteyi kim güncelleyecek?'),
      t('At handover, the client needed to be able to change a page without calling me. For Birleşim TMGD and HD İnşaat Grup, I built the public website and the admin panel behind it. I used PHP and MySQL for the editing tools and JavaScript for the customer experience.','Siteyi teslim ettikten sonra müşterinin bir sayfayı değiştirmek için beni araması gerekmemeliydi. Birleşim TMGD ve HD İnşaat Grup için ziyaretçilerin gördüğü sitenin yanı sıra yönetim panelini de yazdım. İçerik araçlarını PHP ve MySQL ile geliştirdim, arayüzde JavaScript kullandım.'),
      t('In 2017 I wrote web and mobile tools for a GUTS Tickets campaign. That idea of making recurring tasks easier still shows up in my Google Ads automation scripts.','2017’de GUTS Tickets kampanyasının yönetimi için web ve mobil otomasyon araçları yazdım. Tekrarlanan işleri kolaylaştırma fikri yıllar sonra Google Ads için yazdığım betiklerde de karşıma çıktı.'),
      [[SITE.github+'/Useful-Google-Ads-Apps-Scripts-by-Cahit-Karahan',t('Google Ads scripts','Google Ads betikleri')],profile]],
    ['well','2017','Halloween: Horror Well 3D',
      t('An Android arcade game gave me a reason to learn the entire production process. I modelled the objects, made the graphics and wrote the game in Unity and C#. Then I had to make it work in multiple languages and integrate in-app purchases.','Android için bir oyun yapmak, üretim sürecinin tamamını öğrenmek için iyi bir bahaneydi. Nesneleri modelledim, grafikleri hazırladım, oyunu Unity ve C# ile yazdım. Sonra dil desteğini ve uygulama içi satın almayı ekledim.'),
      t('I published it on Google Play in May 2017. AppBrain estimates around 4,000 installs before the game left the store in 2023.','Mayıs 2017’de Google Play’de yayımladım. AppBrain’in tahminine göre oyun 2023’te mağazadan kalkana kadar yaklaşık 4.000 kez indirildi.'),
      [[horror,t('See the release record','Yayın kaydını incele')]]],
    ['altigen',t('By 2019','2019’a gelindiğinde'),'Altıgen · Kelime Patlatmaca',
      t('What if the bubbles in a bubble shooter were letters? I wrote a flood fill algorithm to find connected groups. I kept a 109,000-word Turkish dictionary on the device in SQLite, so checking a word didn’t need a round trip to a server.','Patlatacağımız baloncukların içinde harfler olsa nasıl bir oyun çıkardı? Bitişik grupları bulmak için flood fill algoritmasını kullandım. Kelime kontrolü sırasında sunucudan yanıt beklememek için 109 bin kelimelik Türkçe sözlüğü telefonda, SQLite içinde tuttum.'),
      t('The leaderboard was a different problem. Scores had to travel between devices, so I used Firebase. The public Android listing records 500+ downloads.','Skor tablosunun ihtiyacı farklıydı. Sonuçların cihazlar arasında paylaşılması gerektiği için Firebase kullandım. Android arşivinde 500’ün üzerinde indirme görünüyor.'),
      [[altigen,t('View on AppRecs','AppRecs kaydı')],profile]],
    ['city',t('July 2019','Temmuz 2019'),'Kentin Hikayeleri',
      t('During my internship at JeoIT in Bilkent I led the team of interns building a mobile city guide. The hardest part was what happened after a visitor tapped a map marker and the connection dropped.','Bilkent’teki JeoIT stajımda mobil kent rehberini geliştiren stajyer ekibine liderlik ettim. En ilginç sorun, kullanıcı haritadaki bir noktaya dokunduktan sonra internet kesildiğinde karşımıza çıktı.'),
      t('I wrote 20 user scenarios. We connected the map to a content management system and built an Android version that could read saved stories offline.','20 kullanım senaryosu yazdım. Haritayı içerik yönetim sistemine bağladık ve kayıtlı hikâyeleri çevrimdışı açabilen bir Android sürümü hazırladık.'),
      [[routes.city[lang],t('Follow the build','Geliştirme günlüğü')]]],
    ['websup',t('August 2019','Ağustos 2019'),'WebsUp Trends',
      t('I built a bilingual Android app that brought popular stories together in one list. Readers could compare click counts and preview an article before opening the original site.','Çok okunan içerikleri tek listede toplayan, iki dilli bir Android uygulaması geliştirdim. Okurlar tıklanma sayılarını karşılaştırıp asıl siteye gitmeden yazının özetini görebiliyordu.'),
      t('One of the last bugs I fixed before release was a single comma that stopped the Turkish language file from loading.','Türkçe dil dosyasının yüklenmesini engelleyen tek bir virgül, sürüm kayıtlarına geçen son hatalardan biriydi.'),
      [[websup,t('Android release history','Android sürüm kaydı')]]],
    ['publishing','2020–22',t('From a magazine to a recommendation engine','Dergiden öneri sistemine'),
      t('Friends and I started Kaybolmuşlar to bring new readers to amateur writers. We used software to select headlines and featured pieces. That was my first taste of running an editorial workflow with AI.','Arkadaşlarımla Kaybolmuşlar’ı kurarken amacımız amatör yazarları yeni okurlarla buluşturmaktı. Başlık ve öne çıkan içerik seçimini otomatikleştirdik. Yapay zekâyı bir derginin günlük işlerine böyle dahil ettim.'),
      t('I took that idea further with Gofth. Once content could appear in several languages, even a simple question like “How many views did this author get?” meant tracking which version a reader saw.','Gofth’ta bu fikri birden fazla dile taşıdım. “Bu yazar kaç kez okundu?” sorusuna cevap verebilmek için bile okurun hangi dildeki sürümü gördüğünü ayırt etmek gerekiyordu.'),
      [profile]],
    ['studio','2021–22',t('Selling the things I made','Yaptığım işleri satışa çıkardım'),
      t('I first learned Blender to make objects for my own games. In September 2021 I published seven models on CGTrader. For a Viking ship I supplied the UV layout so the next artist could repaint it. For a kitchen blender I supplied separate parts so an animator could move them.', 'Blender’ı kendi oyunlarıma nesne üretmek için öğrendim. Eylül 2021’de CGTrader’da yedi model yayımladım. Viking gemisini başka bir sanatçı yeniden boyayabilsin diye UV şablonunu da verdim. Bir mutfak blenderının parçalarını ise animatörler hareket ettirebilsin diye ayrı bıraktım.'),
      t('In November 2022 I offered a WooCommerce plugin on R10. Shop owners could keep sold-out products in the catalogue while drawing attention to items customers could order.', 'Kasım 2022’de R10’da bir WooCommerce eklentisi satışa çıkardım. Mağaza sahipleri tükenen ürünleri katalogda tutarken sipariş edilebilenleri öne çıkarabiliyordu.'),
      [[routes.studio[lang],t('See the models','Modelleri incele')],[routes.studio[lang]+'#stock',t('Try the stock display','Stok görünümünü dene')]]],
    ['language','2021',t('Language models in the newsroom','Yayıncılıkta dil modelleri'),
      t('In CKAI Text Processors, I tried BART for summaries and headlines, RoBERTa for filling in words and PEGASUS for paraphrasing. These were separate Python experiments for individual editorial tasks.',
      'CKAI Text Processors’ta özet ve başlık üretmek için BART, eksik sözcükleri tamamlamak için RoBERTa, metni yeniden ifade etmek için PEGASUS denedim. Her editoryal iş için ayrı bir Python deneyi hazırladım.'),
      '',[[routes.lab[lang]+'#ckai',t('Explore my prototypes','Prototiplerimi incele')]]],
    ['life','2021–22','LifeEngine',
      t('Perfectly straight walls looked out of place in an artificial life simulator. I used Perlin noise to generate more organic boundaries. The maintainer merged the change in 2021.','Bir yapay yaşam simülasyonunda cetvelle çizilmiş gibi duran duvarlar gözüme takıldı. Daha doğal sınırlar üretmek için Perlin gürültüsü kullandım. Projenin geliştiricisi değişikliğimi 2021’de kabul etti.'),
      t('The next year I extended the controls for world events in LifeEngine Extended. Today you can explore my own evolving ecosystem in Alien Life Engine.','Ertesi yıl LifeEngine Extended’da dünya olaylarını yöneten kontrolleri genişlettim. Bugün kendi evrim simülasyonumu Alien Life Engine’de deneyebilirsin.'),
      [[life,'LifeEngine #77'],[extended,'Extended #33'],[SITE.origin+'/AlienLifeEngine/','Alien Life Engine']]],
    ['mobile','2023',t('An Android crash and a map bug','Bir Android çökmesi ve bir harita hatası'),
      t('The Key is a goal planner I wrote in Java. A runtime storage permission could crash the app. The fix is public, right down to the lines I changed.','The Key, Java ile yazdığım bir hedef planlama uygulaması. Çalışma sırasında istenen depolama izni uygulamayı çökertebiliyordu. Düzeltmeyi değiştirdiğim satırlara kadar inceleyebilirsin.'),
      t('That September I worked on a map app for drawing and querying shapes with OpenLayers and an ASP.NET API. I fixed a bug that appeared when several data tables shared the page.','Aynı yılın eylülünde OpenLayers ve ASP.NET API ile haritada çizim ve sorgulama yapan bir uygulama üzerinde çalıştım. Aynı sayfada birden fazla veri tablosu açıldığında ortaya çıkan hatayı düzelttim.'),
      [[keyFix,t('Android fix','Android düzeltmesi')],[SITE.github+'/sample-ol/commit/7da3e18015693b162263dde3e86ec5140d296298',t('Map fix','Harita düzeltmesi')],[t(routes.demos.en,routes.demos.tr)+'#map-desk',t('Compare the interfaces','İki arayüzü karşılaştır')]]],
    ['contracts','2024–25','Risy DAO',
      t('I worked on smart contracts, tests and the initial Polygon deployment for Risy DAO. My earlier projects explored price feeds in PariDEX and voting rules in Metaverse Penguins and Badass Bunniez.','Risy DAO’nun akıllı sözleşmeleri, testleri ve Polygon’daki ilk dağıtımı üzerinde çalıştım. Daha önce PariDEX’te fiyat verilerini, Metaverse Penguins ve Badass Bunniez’de oylama kurallarını denemiştim.'),
      '',[[SITE.github+'/Risy-DAO',t('Read the contracts','Sözleşmeleri incele')],profile]],
    ['research',t('Today','Bugün'),t('How does a system recover?','Bir sistem hatadan nasıl döner?'),
      t('A city guide loses its connection. An AI agent receives a bad response. A player saves a second time while the first write is still in progress. I keep coming back to the same question. What can the user still rely on?','Kent rehberinin bağlantısı kesiliyor. Yapay zekâ ajanına hatalı bir yanıt geliyor. Oyuncu, ilk kayıt bitmeden ikinci kez kaydediyor. Yıllar içinde hep aynı soruya dönüyorum. Kullanıcı o anda neye güvenebilir?'),
      t('I build evaluation tools for those failure cases, study recurrent networks and take on software projects that need someone to own the release.','Bu tür hataları ölçen araçlar geliştiriyor, tekrarlayan sinir ağlarını araştırıyor ve yayına kadar teknik sorumluluğunu üstlenebileceğim projeler alıyorum.'),
      [[routes.agents[lang],'LLM Edge Bench'],[routes.research[lang],t('Three papers','Üç araştırma')],[routes.studio[lang],'First Ember'],[routes.odyss[lang],'OdyssNet'],[routes.rescue[lang],t('Project rescue','Proje kurtarma')]]]
  ];
}
