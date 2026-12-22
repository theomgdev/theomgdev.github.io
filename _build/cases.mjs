import { projects, routes } from './projects.mjs';

export const studies = ['charlie','keyapp','bars'];
export function study(L,key,{link,layout,mail,ver}) {
  const {t,htmlLang:lang}=L;
  const p=projects.find(p=>p.page===key);
  const data={
    charlie:{
      label:'2024 → 2026 · JavaScript',
      title:t('Predicting text without a neural net','Sinir ağı olmadan metin tahmini'),
      open:t('Train Charlie7','Charlie7’yi eğit'),
      question:t('How much can you learn from repetition?','Bir metin kendini ne kadar tekrar eder?'),
      copy:t('In 2024 I wrote a program that looked backwards for a familiar pattern. I came back to it with a question. When a phrase has only appeared once, how much should you trust it?','2024’te yazdığım program, tanıdık bir örüntü bulana kadar metinde geriye bakıyordu. Yıllar sonra aklıma şu soru takıldı. Sadece bir kere gördüğün bir ifadeye ne kadar güvenirsin?'),
      rows:[[t('2024 rule, reconstructed','2024 kuralı, yeniden kuruldu'),4.7376],[t('Frozen model','Sabit model'),2.1185],[t('Learning during the test','Test sırasında öğrenen model'),1.9576]],
      unit:t('Bits per character · lower is better','Karakter başına bit · düşük değer daha iyi'),
      heading:t('Why I report two scores','Neden iki ayrı sonuç veriyorum?'),
      story:t('Charlie7 mixes short and long contexts, backing off when the evidence gets thin. I trained it on the first 1,003,854 characters of Tiny Shakespeare and scored the final 111,540. The frozen run keeps its training fixed. The adaptive run predicts each character before learning from it. It gets new evidence as it reads, so I keep that result separate.','Charlie7 kısa ve uzun bağlamları birlikte tartıyor. Örnek azaldıkça daha kısa kalıplara dönüyor. Tiny Shakespeare’in ilk 1.003.854 karakteriyle eğitip son 111.540 karakterinde ölçtüm. Sabit model test boyunca değişmiyor. Uyarlamalı model her karakteri önce tahmin ediyor, sonra ondan öğreniyor. Okudukça yeni veri gördüğü için bu sonucu ayrıca gösteriyorum.'),
      note:t('Tiny Shakespeare · LF line endings · 64 characters of initial context · v2.1.1','Tiny Shakespeare · LF satır sonu · 64 karakter başlangıç bağlamı · v2.1.1'),
      refs:[['/blob/8712bbd/bench/run.js',t('Test harness','Test kodu')],['/blob/8712bbd/bench/baselines.js',t('Baselines','Karşılaştırma modelleri')]],
      next:'odyss',related:t('Explore my recurrent neural model','OdyssNet deneylerini incele'),
      ask:t('Talk about model evaluation','Model değerlendirmeyi konuşalım')
    },
    keyapp:{
      label:'2023 → 2026 · Android / Java',
      title:t('How I cut an Android planner’s APK size by 91%','Android planlayıcımın APK boyutunu nasıl %91 küçülttüm'),
      open:t('See the app & download','Uygulamayı gör ve indir'),
      question:t('What happens after you set a goal?','Hedefi yazdın. Peki yarın?'),
      copy:t('My first version let you write down a goal. When I reopened the project three years later, I wanted a planner that could tell me what to do with the next twenty minutes.','İlk sürümde hedefini yazabiliyordun. Üç yıl sonra projeyi tekrar açtığımda, önümüzdeki yirmi dakikada ne yapacağımı gösterecek bir planlayıcı istiyordum.'),
      rows:[['2023 · APK',3251978],['2026 · v2.0.9',284018],['2026 · v2.0.17',298133]],
      unit:t('APK bytes · v2.0.17 is 90.8% smaller than the 2023 build','APK boyutu (bayt) · v2.0.17, 2023 sürümünden %90,8 küçük'),
      heading:t('What fits in 300 KB?','300 KB’a neler sığar?'),
      story:t('I built the interface in Java using Android’s own controls. The app has no third-party runtime dependencies. A size check runs on each release build. Version 2.0.17 fits habits, focus sessions, a weekly review and an evening recap of the day’s wins into less than 300 KB.','Arayüzü Java ile Android’in kendi bileşenlerini kullanarak yazdım. Uygulama çalışırken üçüncü taraf kütüphaneye ihtiyaç duymuyor. Her sürümde APK boyutunu otomatik kontrol ediyorum. 2.0.17 sürümünde alışkanlık takibini, odak seanslarını, haftalık değerlendirmeyi ve günün kazanımlarını gösteren akşam özetini 300 KB’ın altına sığdırdım.'),
      note:t('I compared the original APK with two release downloads. Installed size and memory use are separate measurements.','İlk APK ile iki sürümün indirilebilir APK dosyalarını karşılaştırdım. Kurulum boyutu ve bellek tüketimi ayrı ölçümler.'),
      refs:[['/blob/b83e6df/app/release/app-release.apk',t('Original APK record','İlk APK kaydı')],['/releases/tag/v2.0.9','v2.0.9'],['/releases/tag/v2.0.17','v2.0.17']],
      next:'rescue',related:t('How I take over a stalled project','Yarım kalan bir projeyi nasıl devralıyorum?'),
      ask:t('Discuss your Android project','Android projeni konuşalım')
    },
    bars:{
      label:'TypeScript · DollarScript',
      title:t('Reading markets in dollars traded','Piyasayı işlem hacmiyle okumak'),
      open:t('Open DollarBars','DollarBars’ı aç'),
      question:t('How long is a million dollars?','Bir milyon dolar kaç dakika sürer?'),
      copy:t('A quiet minute and a market rush get the same width on a clock. I wanted the chart to slow down when little trades and spread out when activity surges.','Zamana göre çizilmiş bir grafikte sakin bir dakikayla piyasanın hızlandığı bir dakika aynı genişlikte. Hareketin yoğunlaştığı anlara daha fazla yer açmak istedim.'),
      heading:t('When a candle hides the sequence','Mumun göstermediği ayrıntı'),
      story:t('DollarBars estimates volume bars from minute candles. A minute’s open, high, low, close and volume cannot tell us the exact order of trades inside it. Replay a session, write an indicator in DollarScript and test simulated orders with fees and slippage to see how assumptions change the result.','DollarBars, bir dakikalık mumdan dolar hacmi bazlı mumları yaklaşık olarak üretiyor. Açılış, en yüksek, en düşük, kapanış ve hacim verileri o dakikadaki işlemlerin sırasını söylemiyor. Bir seansı tekrar oynat, DollarScript ile gösterge yaz ve komisyonla fiyat kaymasının etkisini sanal emirlerle dene.'),
      note:t('Illustration with six invented minutes. Each block is one bar. The volume view assumes a uniform rate within each minute.','Altı dakikalık temsili veri. Her blok bir mum. Hacim görünümünde işlemlerin dakika içine eşit dağıldığını varsaydım.'),
      refs:[['/tree/main/src',t('Chart source','Grafik kodu')],['/blob/main/research/liquidity/'+t('README.md','README_TR.md'),t('Liquidity Map study','Likidite haritası deneyi')],['/blob/main/research/flow/'+t('README.md','README_TR.md'),t('Buyer and seller flow','Alış ve satış akışı')]],
      research:{
        heading:t('How much should the simulation hold?','Simülasyonda ne kadarı piyasada kalsın?'),
        intro:t('Press G in DollarBars to open Growth Compass. Pick a market and add others to your watchlist. The panel shows how the simulated portfolio splits its weight between cash and each market as trading activity changes.','DollarBars’ta G tuşuyla Growth Compass’ı aç. Bir piyasa seçip izleme listene başkalarını ekle. İşlem hacmi değiştikçe simülasyondaki portföyün nakit ve piyasalar arasında nasıl dağıldığını panelde izle.'),
        test:t('The first model fell behind a simple rule that kept half the portfolio invested. I tested 12 alternatives. Only Tempo Compass beat that baseline on the first 22 new markets. It adjusts the weight as dollar candles fill faster or slower. I tested it unchanged on another 22, bringing the total to 65 including the original 21. Adding buy and sell flow made the model worse, so I kept that data on the chart and out of the model.','İlk model, portföyün yarısını piyasada tutan basit kuralın gerisinde kaldı. Denediğim 12 yöntemden yalnızca Tempo Compass ilk 22 yeni piyasada bu kuralı geçti. Bu yöntem, hacim mumlarının dolma hızına göre ağırlığı değiştiriyor. Aynı ayarlarla 22 piyasada daha sınadım. İlk 21 piyasayla birlikte toplam 65 oldu. Alış ve satış akışını ekleyince sonuç kötüleşti. Bu veriyi grafikte tuttum, modelden çıkardım.'),
        refs:[['/blob/main/research/allocation/'+t('README.md','README_TR.md'),t('Read the backtest','Geçmiş veri testini incele')],['/blob/main/src/domain/allocation.ts',t('Allocation code','Dağılım kodu')]]
      },
      next:'lab',related:t('Explore more experiments','Diğer deneyleri incele'),
      ask:t('Discuss a data product','Veri projeni konuşalım')
    }
  }[key];
  const figure=data.rows ? `<div class="measure">${data.rows.map(([name,n])=>`<div><span>${name}</span><strong>${n.toLocaleString(lang,{maximumFractionDigits:4})}</strong></div><i style="width:${100*n/data.rows[0][1]}%"></i>`).join('')}<small>${data.unit}</small></div>`:
    `<div class="measure" data-bars>
      <div class="bar-switch" hidden><button type="button" aria-pressed="true">1 min</button><button type="button" aria-pressed="false">$1M</button></div>
      <div class="bar-grid" aria-hidden="true">${[1,1,1,5,3,1].map(n=>`<i data-count="${n}"></i>`).join('')}</div>
      <strong aria-live="polite">${t('6 minutes · 6 bars','6 dakika · 6 mum')}</strong>
      <small>${t('Volume per minute','Dakikalık hacim')} · $1M / 1 / 1 / 5 / 3 / 1</small>
    </div><script defer src="/assets/bars.js?v=${ver('assets/bars.js')}"></script>`;
  const body=`<article class="wrap project-study">
    <a class="tag" href="${routes.projects[lang]}">← ${L.s2}</a>
    <div class="project-study-hero"><div><div class="tag">${data.label}</div><h1>${p.name}<em>.</em></h1>
    <h2>${data.question}</h2><p>${data.copy}</p>
    <div class="ctas">${link(p.demo+(key==='keyapp'&&lang==='tr'?'tr/':''),data.open,'btn hot')}${link(p.url,'GitHub')}</div></div>
    <figure>${figure}<figcaption>${data.note}</figcaption></figure></div>
    <div class="section split"><h2>${data.heading}</h2><div><p>${data.story}</p>
    <div class="links">${data.refs.map(([url,name])=>link(p.url+url,name)).join('')}</div></div></div>
    ${data.research?`<section class="section split" id="growth-compass"><h2>${data.research.heading}</h2>
      <div><p>${data.research.intro}</p><p>${data.research.test}</p>
      <div class="links">${data.research.refs.map(([url,name])=>link(p.url+url,name)).join('')}</div></div></section>
    `:''}<div class="ctas">${link(mail(p.name+' · '+data.ask),data.ask,'btn hot')}${link(routes[data.next][lang],data.related)}</div>
  </article>`;
  return layout(L,key,p.name+' — '+data.title+' | Cahit Karahan',p.d[lang],body,{
    '@type':'SoftwareSourceCode',name:p.name,codeRepository:p.url,url:p.demo,description:p.d[lang],
    author:{'@id':'https://cahitkarahan.com/#person'}
  });
}
