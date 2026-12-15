import { routes } from './projects.mjs';

export function timeline({t,htmlLang:lang}) {
  const history = routes.journey[lang];
  return [
    [t('Team lead','Ekip liderliği'),'Kentin Hikayeleri · 2019',
      t('Led the intern team building a mobile city guide. I wrote 20 user scenarios and separated data access from the map interface. We shipped an Android build with offline story access.','Kent rehberini geliştiren stajyer ekibine liderlik ettim. 20 kullanım senaryosu yazdım. Veri erişimini harita arayüzünden ayırdım. Kayıtlı hikâyeleri çevrimdışı açabilen bir Android sürümü teslim ettik.'),routes.city[lang]],
    [t('Client work','Müşteri işleri'),t('Corporate websites & automation','Kurumsal siteler ve otomasyon'),
      t('Built responsive sites and custom PHP/MySQL admin panels for Birleşim TMGD and HD İnşaat Grup. Automated Google Ads tasks.','Birleşim TMGD ve HD İnşaat Grup için mobil uyumlu siteler ve PHP/MySQL yönetim panelleri geliştirdim. Google Ads için otomasyon yazdım.'),history+'#freelance'],
    [t('Freelance','Bağımsız işler'),'CGTrader & R10 · 2021–23',
      t('Published seven Blender models on CGTrader. Built a WooCommerce plugin that dims sold-out products. Received ten positive trade ratings on R10 across a range of transactions.', 'CGTrader’da 7 model yayımladım. WooCommerce için stok eklentisi yazdım. R10’da farklı işlemlerden 10 olumlu bildirim aldım.'),routes.studio[lang]],
    [t('Android games','Android oyunları'),'Horror Well · 2017',
      t('Created the 3D assets, wrote the Unity game and published it in multiple languages on Google Play. AppBrain estimates 4,000 installs.','3B modelleri ürettim, oyunu Unity ile yazdım ve Google Play’de çok dilli yayımladım. AppBrain’in tahmini yaklaşık 4.000 indirme.'),history+'#well'],
    [t('Data design','Veri tasarımı'),'Altıgen · Kelime Patlatmaca',
      t('Kept 109,000 Turkish words on the device in SQLite for instant lookup. Used Firebase for shared leaderboards.','109 bin kelimelik Türkçe sözlüğü hızlı arama için cihazda SQLite ile tuttum. Çevrimiçi skor tablolarını Firebase ile kurdum.'),history+'#altigen'],
    [t('Applied AI','Yapay zekâ'),'Kaybolmuşlar & Gofth · 2020–22',
      t('Co-created an online magazine with automated editorial selection. Extended that work to multilingual recommendations and author statistics.','İçerik seçimini otomatikleştirdiğimiz internet dergisinin kurucularından biriydim. Devamında çok dilli öneriler ve yazar istatistikleri geliştirdim.'),history+'#publishing'],
    [t('Open source','Açık kaynak'),'LifeEngine · 2021',
      t('Contributed procedural walls generated with Perlin noise. The project maintainer merged my implementation.','Perlin gürültüsüyle doğal görünümlü duvarlar üreten algoritmayı yazdım. Katkım ana projeye alındı.'),history+'#life'],
    [t('Maintenance','Bakım'),'The Key · 2023',
      t('Fixed an Android storage permission crash in my Java goal planner.','Java ile yazdığım hedef planlama uygulamasında Android depolama izninden kaynaklanan çökme hatasını giderdim.'),history+'#mobile'],
  ];
}


export function offerCopy(t,key) {
  return key==='rescue'?{
    title:t('Software project rescue & deployment','Yarım kalan yazılım projelerini tamamlama ve yayına alma'),
    heading:t('Stuck before launch?','Projen yarım mı kaldı?'),
    description:t('I take over unfinished apps, including AI-generated codebases, fix release blockers and help your team deploy and maintain them.','Yapay zekâyla geliştirilen uygulamalar dahil yarım kalan projeleri devralıyor, hataları gideriyor ve ekibinle yayına alıyorum.'),
    intro:t('Maybe the demo works on your laptop but breaks on the server. Maybe every AI-generated fix brings back an old bug. Show me one user journey that must work on launch day. That’s where we start.','Demo bilgisayarında çalışıyor ama sunucuda açılmıyor olabilir. Belki de yapay zekâya düzelttirdiğin bir hata her değişiklikte geri geliyor. İlk gün mutlaka çalışması gereken tek bir kullanıcı adımını göster. Oradan başlayalım.'),
    steps:[
      [t('Find the first failure','İlk hatayı bulalım'),t('I start from a clean checkout, reproduce the problem and trace it through the interface, API, database and hosting environment. You get a list of blockers ordered by impact, with the evidence for each.','Projeyi temiz bir ortamda kurup hatayı tekrarlıyorum. Arayüzden API’ye, veritabanından sunucuya kadar izini sürüyorum. Hangi sorunun yayını nasıl engellediğini öncelik sırasıyla görebiliyorsun.')],
      [t('Decide what earns a place in the release','İlk sürümü birlikte belirleyelim'),t('We agree on a small release with a concrete acceptance test. For a shop, that might be placing an order, reloading the page and seeing exactly one order in the customer’s history. I write the failing test first and keep the parts of your app that work.','İlk sürüm için gözlemlenebilir bir kabul ölçütü seçiyoruz. Bir mağazada bu, sipariş verdikten sonra sayfayı yenilediğinde hesap geçmişinde tam bir sipariş görmek olabilir. Önce hatayı yakalayan testi yazıyor, çalışan kısımları koruyorum.')],
      [t('Rehearse deployment and rollback','Yayın ve geri dönüşü prova edelim'),t('I run the release on staging, check migrations and logs and document how to roll back. We repeat the acceptance test after deployment. Your team gets a release checklist and a walkthrough of the decisions behind it.','Sürümü önce test ortamına alıyor, veritabanı geçişlerini ve kayıtları kontrol edip geri dönüş adımlarını yazıyorum. Yayından sonra kabul testini tekrarlıyoruz. Ekibinle birlikte yayın listesinin üzerinden geçip her kararın nedenini konuşuyoruz.')]
    ],
    example:t('A real example from Sancak','Sancak’tan gerçek bir örnek'),
    text:t('What if a player saves while an earlier save is still being written? In Sancak I made a second write follow the first, so the latest changes reach storage. It’s a small detail that matters when a campaign lasts generations.','Bir oyuncu önceki kayıt henüz diske yazılırken tekrar kaydederse ne olur? Sancak’ta ilk işlem bittiğinde güncel durumu yeniden yazdırdım. Nesiller süren bir oyunda ilerlemeyi koruyan küçük bir ayrıntı.'),
    cta:t('Discuss my project','Projemi konuşalım'),
    body:t('What should work…\nWhat happens instead…\nStack and target date…','Çalışması gereken özellik…\nŞu an olan…\nTeknolojiler ve hedef tarih…')
  }:{
    title:t('AI agent development, prompt engineering & LLM evaluation','Yapay zekâ ajanları, prompt mühendisliği ve LLM testleri'),
    heading:t('Can your agent recover?','Ajanın hatadan dönebiliyor mu?'),
    description:t('I build AI agent harnesses with testable prompts, model routing, tool contracts, retrieval and multi-turn LLM evaluations.','Test edilebilir promptlar, model yönlendirme, araçlar, hafıza ve çok turlu LLM testleriyle yapay zekâ ajanları için çalışma ortamları kuruyorum.'),
    intro:t('An agent can get the first answer right and still fail the job. Give me an example where yours went wrong. I turn it into a repeatable test before changing the prompt, the model or the tools.','Bir ajan ilk soruyu doğru yanıtlayıp işi yine de yarım bırakabilir. Bana yanlış giden bir örnek göster. Promptu, modeli veya araçları değiştirmeden önce o örneği tekrar çalıştırabileceğimiz bir teste dönüştürelim.'),
    steps:[
      ['Keel',t('For coding agents I put the repository’s rules in one AGENTS.md. A useful rule can be checked. For example, change the implementation to make the original bug return. Does the new test fail?','Kodlama ajanları için proje kurallarını tek bir AGENTS.md dosyasında topluyorum. İyi bir kural sınanabilir. Örneğin, eski hatayı geri getiren bir değişiklik yaptığında yeni testin bunu yakalıyor mu?'),'keel'],
      ['Hermes · Claude · OmniRoute',t('I work with Hermes and Claude Code and design fallback chains in OmniRoute. A coding task needs a model that can use the required tools. If a provider fails, the next model must still be able to finish the job.','Hermes ve Claude Code ile çalışıyor, OmniRoute’ta yedek model sıraları tasarlıyorum. Bir sağlayıcı yanıt vermediğinde sıradaki modelin aynı araçları kullanabilmesi ve kalan işi tamamlayabilmesi gerekiyor.')],
      ['bume-rag',t('I’m testing how agents find relevant past work. My retrieval benchmark combines keyword matches and embeddings, so an exact file name and a paraphrased question both have a chance to surface the right passage. The memory store is still experimental.','Ajanların geçmiş çalışmalara erişimini araştırıyorum. Arama deneyinde sözcük ve vektör eşleşmelerini birleştiriyorum. Böylece dosya adıyla da farklı sözcüklerle anlatılan bir soruyla da ilgili metne ulaşmak mümkün. Proje henüz deney aşamasında.'),'bume-rag']
    ],
    example:'LLM Edge Bench',
    text:t('Try this evaluation in the graph editor. Ask a model to extract an invoice total as JSON. If it returns prose, give it one reminder of the schema. Record a first-pass success, a recovery and a second failure as three different outcomes. Now change the prompt and run the same cases again.','Grafik editöründe şu testi dene. Modelden bir faturanın toplamını JSON olarak çıkarmasını iste. Düz metin dönerse şemayı bir kez hatırlat. İlk denemede başarıyı, hatadan dönüşü ve ikinci hatayı ayrı kaydet. Şimdi promptu değiştirip aynı örnekleri yeniden çalıştır.'),
    cta:t('Discuss an AI workflow','Ajan projemi konuşalım'),
    body:t('Our agent should…\nIt gets stuck when…\nWe’ll know it works when…','Ajanın görevi…\nTakıldığı yer…\nBaşarı ölçütümüz…')
  };
}
