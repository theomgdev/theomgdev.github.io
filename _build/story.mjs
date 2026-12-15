import { horror, life, extended } from './projects.mjs';
import { SITE } from './content.mjs';

export function timeline(t) {
  return [
    [t('Current','Günümüz'),'Evlog Mimarlık',t('Senior full-stack engineer. My commercial work spans B2B software, WordPress, WooCommerce integrations and ad operations.','Kıdemli full-stack yazılım mühendisi. Ticari deneyimim B2B yazılım, WordPress, WooCommerce entegrasyonları ve reklam operasyonlarını kapsıyor.')],
    ['2025–26',t('Independent AI research','Bağımsız yapay zekâ araştırmaları'),t('Built OdyssNet and Aleph to study recurrent neural architectures. Designed LLM Edge Bench for multi-turn evaluations, Keel for agent instructions and routing policies for my Hermes and OmniRoute setup.','Tekrarlayan sinir ağlarını araştırmak için OdyssNet ve Aleph’i geliştirdim. Çok turlu testler için LLM Edge Bench’i, ajan yönergeleri için Keel’i, kendi Hermes ve OmniRoute ortamım için model yönlendirme kurallarını tasarladım.')],
    ['2024–25','Risy DAO',t('Worked on the initial Polygon deployment, smart contracts and tests.','Polygon üzerindeki ilk dağıtımda, akıllı sözleşmelerde ve testlerde çalıştım.'),SITE.github+'/Risy-DAO'],
    ['2021–22','LifeEngine & LifeEngine Extended',t('Contributed procedural terrain and new world event controls to two artificial life simulators.','İki yapay yaşam simülasyonuna prosedürel arazi üretimi ve dünya olayları için yeni kontroller ekledim.'),life,extended],
    ['2017','Halloween: Horror Well 3D',t('Built and published a Unity game for Android. I created the 3D assets, localised the game and integrated in-app purchases. AppBrain estimates 4,000 downloads before delisting.','Unity ile Android oyunu geliştirip yayımladım. 3B varlıkları ürettim, dil desteğini ve uygulama içi satın almayı ekledim. AppBrain’e göre mağazadan kalkana kadar yaklaşık 4.000 kez indirildi.'),horror],
    [t('Early work','İlk işler'),t('Ütopya Media & freelance','Ütopya Medya ve serbest işler'),t('A year of part-time agency work building websites with PHP, MySQL and JavaScript, alongside graphic design and 3D modelling.','Bir yıl yarı zamanlı ajans çalışması. PHP, MySQL ve JavaScript ile web siteleri geliştirdim, grafik tasarım ve 3B modelleme yaptım.')],
    ['2015',t('Accessible education','Erişilebilir eğitim'),t('Helped develop an accessible platform for Konevi School for Hearing-Impaired Children in Konya.','Konya’daki Konevi İşitme Engelliler Okulu için engelsiz platformun geliştirilmesine katkı verdim.')]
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
