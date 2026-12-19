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
    [t('Open source','Açık kaynak'),'LifeEngine · 2021–22',
      t('Maintainers merged my work on procedural walls in LifeEngine and event controls in LifeEngine Extended.','LifeEngine’de duvar üretimi, LifeEngine Extended’da olay denetimleri için yazdığım kodlar ana projelere alındı.'),history+'#life'],
    [t('App revival','Yenileme'),'The Key · 2023 → 2026',
      t('Fixed a storage permission crash in my Java planner. Three years later I rebuilt it with a weekly review and a 91% smaller APK.','Java planlayıcımdaki depolama izni hatasını çözdüm. Üç yıl sonra haftalık değerlendirme ekleyip APK boyutunu %91 küçülttüm.'),routes.keyapp[lang]],
  ];
}


export function offerCopy(t,key) {
  return key==='rescue'?{
    title:t('Software project rescue & deployment','Yarım kalan yazılım projelerini tamamlama ve yayına alma'),
    heading:t('Stuck before launch?','Projen yarım mı kaldı?'),
    description:t('Cahit Karahan, freelance full-stack engineer in Türkiye. I take over unfinished web apps, debug AI-generated code and get MVPs ready for deployment.','Bağımsız yazılımcı Cahit Karahan. Yarım kalan web projelerini devralıyor, yapay zekâyla yazılmış koddaki hataları gideriyor ve MVP’leri yayına alıyorum.'),
    intro:t('I’m Cahit Karahan, a freelance full-stack engineer in Ankara. I take over unfinished web apps, including MVPs built with AI. Show me what worked in the demo and where it breaks for a real user.','Ben Cahit Karahan, Ankara’da bağımsız çalışan bir yazılımcıyım. Yapay zekâyla geliştirilenler dahil yarım kalan web projelerini devralıp yayına alıyorum. Demoda çalışan ama gerçek kullanıcıda takılan ilk adımı göster. Oradan başlayalım.'),
    questions:[
      [t('My app works locally. Why does it fail after deployment?','Uygulamam bilgisayarımda çalışıyor. Sunucuda neden bozuluyor?'),
       t('Open a link inside the app, then refresh the page. If only the refresh returns a 404, I check how the host handles deep links. If the page loads but the data is missing, I compare the first failed API request in both environments.','Uygulama içinden bir sayfaya git, sonra sayfayı yenile. Yalnızca yenileyince 404 görüyorsan önce sunucunun o adrese gelen isteği nasıl yönlendirdiğine bakarım. Sayfa açılıyor ama veriler gelmiyorsa başarısız olan ilk API isteğini iki ortamda karşılaştırırım.')],
      [t('Do we have to rewrite an app built with Lovable or Cursor?','Lovable veya Cursor ile yaptığım uygulamayı baştan mı yazmak gerekiyor?'),
       t('Often we can keep most of it. For a React app, I follow one action from the button click to the database and back. If the screen says “saved” but the change disappears after a refresh, I check what the server actually stored before touching the interface.','Çoğu zaman çalışan bölümleri koruyabiliriz. React ile yazılmış bir uygulamada düğmeye tıklanmasından veritabanına ve tekrar ekrana kadar tek bir işlemi izlerim. Ekranda “kaydedildi” yazmasına rağmen değişiklik yenileyince kayboluyorsa arayüzü değiştirmeden önce sunucunun ne kaydettiğine bakarım.')],
      [t('Can I get an estimate without sharing my repository?','Kodu paylaşmadan nasıl fiyat teklifi alabilirim?'),
       t('Send a short recording with private details removed, the expected result, your stack and your deadline. I can scope an initial investigation from that. Before estimating the whole release, I need to reproduce the issue and check the code. Keep credentials and customer data out of the email.','Özel bilgileri gizlediğin kısa bir ekran kaydı, beklediğin sonuç, kullandığın teknolojiler ve hedef tarihle ilk incelemenin kapsamını çıkarabilirim. Tüm işe fiyat vermeden önce hatayı tekrarlayıp kodu görmem gerekir. E-postaya şifre veya müşteri verisi ekleme.')]
    ],
    steps:[
      [t('Find the first failure','İlk hatayı bulalım'),t('I start from a clean checkout, reproduce the problem and trace it through the interface, API, database and hosting environment. You get a list of blockers ordered by impact, with the evidence for each.','Projeyi temiz bir ortamda kurup hatayı tekrarlıyorum. Arayüzden API’ye, veritabanından sunucuya kadar izini sürüyorum. Hangi sorunun yayını nasıl engellediğini öncelik sırasıyla görebiliyorsun.')],
      [t('Decide what earns a place in the release','İlk sürümü birlikte belirleyelim'),t('We agree on a small release with a concrete acceptance test. For a shop, that might be placing an order, reloading the page and seeing exactly one order in the customer’s history. I write the failing test first and keep the parts of your app that work.','İlk sürüm için gözlemlenebilir bir kabul ölçütü seçiyoruz. Bir mağazada bu, sipariş verdikten sonra sayfayı yenilediğinde hesap geçmişinde tam bir sipariş görmek olabilir. Önce hatayı yakalayan testi yazıyor, çalışan kısımları koruyorum.')],
      [t('Rehearse deployment and rollback','Yayın ve geri dönüşü prova edelim'),t('I run the release on staging, check migrations and logs and document how to roll back. We repeat the acceptance test after deployment. Your team gets a release checklist and a walkthrough of the decisions behind it.','Sürümü önce test ortamına alıyor, veritabanı geçişlerini ve kayıtları kontrol edip geri dönüş adımlarını yazıyorum. Yayından sonra kabul testini tekrarlıyoruz. Ekibinle birlikte yayın listesinin üzerinden geçip her kararın nedenini konuşuyoruz.')]
    ],
    example:t('A real example from Sancak','Sancak’tan gerçek bir örnek'),
    text:t('In my browser game Sancak, a second save request could disappear during a write. My regression test sends three versions in quick succession. It expects the game to write version 1, then version 3. If that final write fails, all three callers must see the failure.','Tarayıcı oyunum Sancak’ta kayıt sürerken gelen yeni istek kaybolabiliyordu. Yazdığım regresyon testinde art arda üç sürüm gönderiyorum. Oyun önce 1. sürümü, ardından en güncel olan 3. sürümü yazmalı. Son yazma başarısız olursa üç isteğin de hata aldığını doğruluyorum.'),
    cta:t('Discuss my project','Projemi konuşalım'),
    body:t('What should work…\nWhat happens instead…\nStack and target date…','Çalışması gereken özellik…\nŞu an olan…\nTeknolojiler ve hedef tarih…')
  }:{
    title:t('AI agent development, prompt engineering & LLM evaluation','Yapay zekâ ajanları, prompt mühendisliği ve LLM testleri'),
    heading:t('Can your agent recover?','Ajanın hatadan dönebiliyor mu?'),
    description:t('Cahit Karahan builds AI agent harnesses and evaluates prompts, tool use, retrieval and multi-turn recovery. Try an example from LLM Edge Bench.','Cahit Karahan yapay zekâ ajanları için çalışma ortamları kuruyor. Promptları, araç kullanımını ve hatadan dönüşü nasıl test ettiğini LLM Edge Bench örneğinde incele.'),
    intro:t('I’m Cahit Karahan. I build AI agent harnesses and test how agents use tools, retrieve information and recover from mistakes. Show me one conversation where your agent got stuck. I’ll turn it into a repeatable test.','Ben Cahit Karahan. Yapay zekâ ajanlarının çalıştığı altyapıyı kuruyor, araç kullanımını, bilgi erişimini ve hatadan dönüşü test ediyorum. Ajanının takıldığı bir konuşmayı göster. Birlikte tekrarlanabilir bir teste dönüştürelim.'),
    questions:[
      [t('Should I change the prompt or switch models?','Promptu mu değiştirmeliyim, modeli mi?'),
       t('Save the failed input, the tool results and the expected outcome. Run the same case with only the prompt changed, then try the original prompt with a second model. Track first attempts and retries separately so extra calls don’t hide a regression.','Hatalı örnekteki girdiyi, araç sonuçlarını ve beklenen çıktıyı kaydet. Önce yalnızca promptu değiştirerek dene. Sonra ilk promptu ikinci bir modelle çalıştır. Ek çağrılar gerilemeyi gizlemesin diye ilk denemeleri ve tekrarları ayrı değerlendir.')],
      [t('Why does my RAG assistant miss an answer in my documents?','RAG asistanım belgelerdeki cevabı neden bulamıyor?'),
       t('Look at the passages the model actually received. If the answer is missing, test retrieval with an exact term and a paraphrase. If the right passage is present, check whether the generated answer cites it accurately.','Modelin gerçekten aldığı metin parçalarına bak. Yanıt yoksa aynı bilgiyi hem belgedeki ifadeyle hem de farklı sözcüklerle ara. Doğru paragraf zaten gelmişse modelin o kaynağı doğru yorumlayıp yorumlamadığını kontrol et.')],
      [t('What does an AI agent harness do?','Yapay zekâ ajanı için harness ne işe yarar?'),
       t('It controls which tools the agent can call, checks results and decides when to retry or stop. For example, if an invoice total is missing, the harness can ask once for a corrected response and then flag the invoice for review.','Ajanın hangi araçları çağırabileceğini belirler, sonuçları denetler ve ne zaman yeniden denenip ne zaman durulacağını yönetir. Örneğin fatura toplamı eksikse bir kez düzeltme isteyebilir, ikinci denemede de sonuç alamazsa faturayı insan incelemesine ayırabilir.')]
    ],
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
