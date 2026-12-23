import {readFileSync} from 'node:fs';

function work(fragment,name,group,year,stack,en,tr) {
  return {fragment,name,group,year,stack,d:{en,tr},page:'lab',wip:true,localized:({'jev-order':'Jev · Seçenek sırası',catalogue:'Mobil fiyat kataloğu',marine:'Denizcilik hizmetleri yönetim paneli'})[fragment] || name};
}

export const prototypes = [
  work('retiarius','Retiarius','lab','2026','PyTorch · MNIST',
    'I tested whether a network of 16 small modules could keep reading handwritten digits when parts failed. The answer depended on what failed.',
    '16 küçük modülden oluşan bir ağın, bazı parçaları devre dışı kaldığında el yazısı rakamları okuyup okuyamadığını ölçtüm. Sonuç, hangi parçanın bozulduğuna göre değişti.'),
  work('koz','KÖZ','play','2026','MMORPG',
    'I asked AI to build a game overnight. The first morning I found a wall bug and spent 720 gold. Watch the playtest while the game is in development.',
    'Yapay zekâdan bir gecede oyun yapmasını istedim. Sabah bir duvar hatası buldum, bir de 720 altın harcadım. Oyun geliştirme aşamasında, ilk oynanış kaydı yayında.'),
  work('neural-dreams','Neural Dreams','play','2026','WebGL2 · GLSL · CPPN',
    'I put a neural network inside a fragment shader. Up to 262,144 particles trace its contours. Dragging bends the flow, and a click gives the network a new set of weights. These are four frames I saved from the simulation.',
    'Piksel rengini hesaplayan küçük bir sinir ağını doğrudan ekran kartında çalıştırdım. Ağın ürettiği alanın çizgilerini 262.144’e kadar parçacık izliyor. Sürükleyince akış bükülüyor, tıklayınca ağırlıklar değişiyor. Aşağıda simülasyondan kaydettiğim dört kare var.'),
  work('causalforge','CausalForge','ai','2026','Next.js · TypeScript',
    'How do you keep an AI narrator from giving back an item the player used three turns ago? I separated story generation from the game state that tracks inventory, character stats and relationships.',
    'Oyuncunun üç tur önce tükettiği bir eşyayı yapay zekâ anlatıcısı nasıl hatırlar? Envanteri, karakter özelliklerini ve ilişkileri tutan oyun durumunu metin üretiminden ayırdım.'),
  work('catalogue','Mobile price catalogue','apps','2026','React · Capacitor · Android · XLSX',
    'I built an Android tool for working with price lists in spreadsheets. It identifies product columns, imports stock updates and calculates unit costs after discounts and bonus quantities.',
    'Excel fiyat listeleriyle çalışan bir Android aracı geliştirdim. Ürün sütunlarını buluyor, stok güncellemelerini içeri alıyor ve iskonto ile bedelsiz ürünleri hesaba katarak birim maliyeti çıkarıyor.'),
  work('marine','Marine services CMS','apps','2026','PHP · JavaScript',
    'I built a site and admin panel for a marine services business. Staff can update equipment, project references and galleries, and review incoming enquiries in the same panel.',
    'Denizcilik hizmetleri için web sitesi ve yönetim paneli hazırladım. Ekip aynı panelden ekipman listesini, referansları ve galerileri güncelleyip gelen talepleri inceleyebiliyor.'),
  work('evograd','EvoGrad','lab','2026','CUDA C++ · cuRAND',
    'I wrote CUDA kernels to perturb model weights in parallel and estimate a gradient from the resulting losses. A two-layer XOR example exercises the training loop without automatic differentiation.',
    'Model ağırlıklarını paralel olarak değiştirip kayıp değerlerinden gradyan tahmin eden CUDA çekirdekleri yazdım. Eğitim döngüsünü otomatik türev kullanmadan iki katmanlı bir XOR örneğine uyguladım.'),
  work('particle-sim','ParticleSim','play','2026','Python · PyTorch',
    'I gave particle groups different rules for attraction and repulsion. I split pairwise calculations into blocks to limit peak memory on the GPU.',
    'Farklı parçacık gruplarına farklı çekim ve itme kuralları verdim. Ekran kartının anlık bellek ihtiyacını düşürmek için parçacık çiftleri arasındaki hesapları bloklara böldüm.'),
  work('ubits','Ubits','play','2026','PyTorch · Artificial life',
    'I adapted OdyssNet into a nine-neuron controller for each creature in a simulated ecosystem. I use it to explore how foraging and individual learning interact across generations.',
    'Sanal bir ekosistemde her canlı için OdyssNet’ten dokuz nöronlu bir denetleyici türettim. Besin arama davranışıyla bireysel öğrenmenin nesiller boyunca nasıl etkileştiğini inceliyorum.'),
  work('ingeny','Ingeny','lab','2026','Python · PyTorch',
    'Can an optimiser decide when a model needs more capacity? I paired a simple gradient step with a mechanism for growing the network, then wrote tests for the optimiser and its changing structure.',
    'Bir optimizasyon algoritması modelin ne zaman daha fazla kapasiteye ihtiyaç duyduğunu belirleyebilir mi? Basit bir gradyan adımına ağı genişleten bir mekanizma ekledim. İkisi için de test yazdım.'),
  work('hebbnet','HebbNet','lab','2026','PyTorch · RMSNorm',
    'I experimented with short-lived connection strengths that change as inputs arrive. Separate decay parameters let me test how long the effect of an earlier signal lasts.',
    'Girdi geldikçe değişen geçici bağlantı ağırlıklarıyla deney yaptım. Ayrı sönüm parametreleriyle önceki bir sinyalin etkisinin ne kadar sürdüğünü sınadım.'),
  work('easyoptim','EasyOptim','lab',null,'Python · Optimisation',
    'I built a prototype that infers update sizes from the history of gradients. It tracks how consistently gradients point in the same direction and how their magnitude changes.',
    'Güncelleme büyüklüğünü gradyanların geçmişinden çıkaran bir prototip geliştirdim. Gradyanların yönlerini ne kadar koruduğunu ve büyüklüklerinin nasıl değiştiğini izliyor.'),
  work('realnet-core','RealNet 2.0','lab','2025','Python · PyTorch',
    'I explored depth in time by repeatedly updating a network with no hidden layers. I wrote a trainer and used XOR and handwritten digit recognition as test cases.',
    'Gizli katmanı olmayan bir ağı art arda güncelleyerek zaman içinde derinlik fikrini araştırdım. Bir eğitim aracı yazıp XOR ve el yazısı rakam tanıma örnekleri üzerinde çalıştım.'),
  work('quantum-text','Quantum Text Collapse','ai','2025','JavaScript · Alpine.js',
    'A browser text generator that learns which words follow one another. I made the n-gram size adjustable and added a way to continue training an existing model with new text.',
    'Hangi sözcüklerin birbirini izlediğini öğrenen bir tarayıcı uygulaması yazdım. N-gram boyutunu ayarlanabilir yaptım ve mevcut modeli yeni metinlerle eğitmeye devam etme özelliği ekledim.'),
  work('jev-ish','Jev-ISH','ai','2026','TypeScript · Next.js · Vitest',
    'I split long inputs across requests and limited concurrency per provider. In a 30-case historical forecast test I excluded live news to avoid leaking future information. The model still lost to a simple baseline.',
    'Uzun girdileri birden fazla isteğe bölüp her sağlayıcının eşzamanlı istek sayısını ayrı sınırladım. 30 tahminlik geriye dönük testte geleceğin bilgisini sızdırmamak için güncel haberleri çıkardım. Model basit bir referansın gerisinde kaldı.'),
  work('jev-order','Jev · Choice order','ai','2026','TypeScript · AI SDK',
    'Would changing the order of four options change where an AI routes a support ticket? I tested all 24 permutations. The model chose technical support every time on this one ticket. Other tickets remain untested in this run.',
    'Dört seçeneğin sırası, bir destek talebinin hangi ekibe gideceğini değiştirir mi? 24 sıralamanın tümünü denedim. Model aynı talebi her defasında teknik desteğe yönlendirdi. Bu deney tek bir talebi kapsıyor.'),
  work('realnet','RealNet Diffusion','lab','2025','Python · PyTorch',
    'I took a sketch of a layerless recurrent network and built an image generation experiment. The prototype uses a recurrent state to predict noise at successive diffusion steps.',
    'Katmansız, tekrarlayan bir ağ için hazırladığım taslağı görsel üretim deneyine taşıdım. Prototip, difüzyon adımlarındaki gürültüyü tahmin etmek için ağın tekrarlayan durumunu kullanıyor.'),
  work('pampi','Pampi Trader Evo','lab','2025','Rust · WebAssembly · TypeScript',
    'In a browser simulation, I moved neural network mutation and crossover into Rust compiled to WebAssembly. I kept a TypeScript path for browsers where the module fails to load.',
    'Tarayıcıdaki simülasyonda sinir ağlarının mutasyon ve çaprazlama işlemlerini Rust ile yazıp WebAssembly’ye derledim. Modül yüklenemezse çalışacak TypeScript sürümünü de korudum.'),
  work('dodo','Dodo-Todo','apps','2025','React · TypeScript',
    'A task list for people who want to define their own numbers, such as effort or urgency. Each list has its own fields and defaults. The browser stores the data locally.',
    'Bir listede efor, diğerinde aciliyet gibi sayısal alanları kendin tanımlayabildiğin bir görev uygulaması. Her listenin ayrı varsayılan değerleri var. Veriler tarayıcıda saklanıyor.'),
  work('easyfin','EasyFinLab','lab','2026','Python · Simulation',
    'I built a Python framework for testing strategies on historical data. It separates the decision for each instrument from the rules applied across a portfolio.',
    'Geçmiş verilerle stratejileri sınamak için bir Python kütüphanesi yazdım. Her varlık için alınan kararları portföy genelinde uygulanan kurallardan ayırdım.'),
  work('risy-connector','RisyConnector','more',null,'JavaScript · HTTP',
    'My library repeated network requests when several views needed the same data. I explored how to cache individual results and when to fetch fresh data.',
    'Yazdığım kütüphanede farklı ekranlar aynı veriye ihtiyaç duyduğunda ağ istekleri tekrarlanıyordu. Sonuçları ayrı ayrı önbelleğe almayı ve verinin ne zaman yenilenmesi gerektiğini araştırdım.'),
  work('ckai','CKAI Text Processors','ai','2021','Python · BART · RoBERTa · PEGASUS',
    'I wrote separate scripts for summarising articles, suggesting headlines, answering questions and rewriting text. I could try a new model for one editorial task without replacing the whole toolset.',
    'Makale özetleme, başlık önerme, soru yanıtlama ve metinleri yeniden yazma işleri için ayrı betikler hazırladım. Böylece tek bir editoryal görev için modeli değiştirebiliyordum.'),
  work('cknodular','CKNodular','more','2021','JavaScript · Language design',
    'I experimented with a tiny expression language. A chain of nodes holds values and operations, and a dictionary defines the syntax and behaviour of each operation.',
    'Küçük bir ifade dili tasarladım. Değer ve işlemleri bir düğüm zincirinde tuttum. Her işlemin nasıl yazılacağını ve ne yapacağını bir sözlükte tanımladım.'),
  work('bidtill','BidTill','apps','2019','Ionic · Angular · TypeScript',
    'I prototyped a mobile marketplace where a buyer could move from a product page to an offer and a conversation with the seller.',
    'Alıcının ürün sayfasından teklif ekranına, oradan da satıcıyla sohbete geçebildiği bir mobil pazar yeri prototipi geliştirdim.'),
  work('bunny','Easter · Mad Bunny','play','2019','Unity · C#',
    'I worked on a mobile game prototype with touch controls, camera movement and animated eggs. The camera controller handles obstacles between the player and the camera.',
    'Dokunmatik kontrolleri, kamera hareketini ve yumurta animasyonlarını hazırladığım bir mobil oyun prototipi. Kamera denetleyicisinde oyuncuyla kamera arasına giren engelleri ele aldım.')
];

// Summary matches the experiment's trimmed mean. Export contains measurements only.
const data=readFileSync(new URL('../assets/retiarius.csv',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
function score(mode,percent,variant) {
  const runs=data.filter(([m,l,v])=>m===mode&&+l===percent&&v===variant);
  if(runs.length!==10 || new Set(runs.map(r=>r[3])).size!==10) throw Error('Expected ten seeds per condition');
  const values=runs.map(r=>100*Number(r[5])/Number(r[4])).sort((a,b)=>a-b);
  return (values.slice(2,8).reduce((a,b)=>a+b,0)/6).toFixed(2);
}

function experiment(t) {
  const arms=[['colony',t('16 modules','16 modül')],['colony_noplast',t('16 modules, plasticity off','16 modül, plastisite kapalı')],['monolith',t('Single network','Tek ağ')]];
  const chart=(mode,level)=>`<div class="bars"><h3>${mode==='cell'?t('Modules removed','Devre dışı modüller'):t('Random weights zeroed','Rastgele sıfırlanan ağırlıklar')}</h3>
    ${arms.slice(0,mode==='cell'?2:3).map(([key,name])=>{
      const val=score(mode,level,key);
      return `<div>${name}<strong>${t(val+'%','%'+val.replace('.',','))}</strong><span><i style="width:${val}%"></i></span></div>`;
    }).join('')}</div>`;
  function finding(v) {
    const fmt=(mode,arm)=>{const n=score(mode,v,arm);return t(n+'%','%'+n.replace('.',','))};
    const cell=fmt('cell','colony'),weight=fmt('weight','colony'),single=fmt('weight','monolith');
    return t(`With ${v*16/100} of 16 modules offline, the network retained ${cell} of its original accuracy. When I randomly zeroed weights with ${v}% probability, it retained ${weight}. A single network did better at ${single}.`,
      `16 modülden ${v*16/100} tanesi devre dışıyken ağ başlangıçtaki doğruluğunun ${cell} kadarını korudu. Ağırlıkları %${v} olasılıkla rastgele sıfırladığımda bu oran ${weight} oldu. Tek ağ aynı testte ${single} ile daha iyi sonuç verdi.`);
  }
  return `<section class="retention">
    <div class="lab-switch"><h2>${t('How much accuracy survives?','Doğruluğun ne kadarı korunuyor?')}</h2>
    <div hidden role="group" aria-label="${t('Share disabled','Devre dışı kalan oran')}">${[25,50,75].map(v=>`<button data-level="${v}" aria-pressed="${v===50}">${t(v+'%','%'+v)}</button>`).join('')}</div></div>
    <div aria-live="polite">${[25,50,75].map(v=>`<div data-results="${v}"><strong>${t('Damage','Kayıp')} ${t(v+'%','%'+v)}</strong>
      <div class="measures">${chart('cell',v)}${chart('weight',v)}</div>
      <p>${finding(v)}</p></div>`).join('')}</div>
    <details><summary>${t('Method and data','Yöntem ve veriler')}</summary>
      <p>${t('I trained each configuration for four epochs on MNIST and disabled adaptation during testing. For each of ten seeds I divided accuracy after damage by the original accuracy. I dropped the two highest and two lowest ratios and averaged the remaining six. Each module sees a patch of the image. The single network sees the full image and has no independently removable modules. These measurements describe this experiment only.',
      'Her yapılandırmayı MNIST üzerinde dört tur eğittim. Test sırasında uyarlamayı kapattım. On farklı rastgele başlangıcın her biri için hasar sonrası doğruluğu ilk doğruluğa böldüm. En yüksek ve en düşük ikişer oranı çıkarıp ortadaki altı değerin ortalamasını aldım. Her modül görüntünün bir parçasını, tek ağ ise tamamını görüyor. Tek ağda bağımsız olarak çıkarılabilen modül yok. Bu ölçümler yalnızca bu deney için geçerli.')}</p>
      <a href="/assets/retiarius.csv" download>${t('Download 150 measurements','150 ölçümü indir')} ↓ CSV</a>
    </details>
  </section>`;
}

function dreams(t,arrow) {
  const views=['a','b','c','d'].map((key,i)=>({url:'/assets/img/dreams/'+key+'.webp',label:t('Frame ','Kare ')+(i+1)}));
  return `<figure class="dreams" data-gallery>
    <img loading="lazy" src="${views[0].url}" width="1264" height="625" alt="Neural Dreams · ${views[0].label}">
    <figcaption><div class="angles" role="group" aria-label="Neural Dreams">${views.map(({url,label},i)=>`<a href="${url}" data-alt="Neural Dreams · ${label}" ${i===0?'aria-current="true"':''}>${label}</a>`).join('')}</div>
    <a class="full-view" href="${views[0].url}" aria-label="${t('Open image','Görseli aç')}">${arrow}</a></figcaption>
  </figure>`;
}

export function notebook({t,htmlLang:lang},{mail,archive,link,arrow,koz}) {
  const title=t('Prototypes & experiments','Prototipler ve deneyler');
  const description=t('Explore private builds and unfinished experiments. The years mark when I worked on each idea. Ask for a walkthrough of any project.',
    'Özel prototiplerimden ve tamamlanmamış deneylerimden bir seçki. Tarihler, her fikir üzerinde çalıştığım dönemi gösteriyor. Merak ettiğin projeyi birlikte inceleyebiliriz.');
  const name=p=>t(p.name,p.localized);
  const body=`<div class="wrap section notes"><a class="kicker" href="${archive}">${t('Project archive','Proje arşivi')} / WIP</a>
    <h1>${title}<em>.</em></h1><p class="lead">${description}</p>
    <nav class="note-index" aria-label="${t('Prototypes','Prototipler')}">${prototypes.map(p=>`<a href="#${p.fragment}">${name(p)}</a>`).join('')}</nav>
    ${prototypes.map(p=>`<article id="${p.fragment}"><div class="note-line"><div>
      <span class="kicker">WIP${p.year?' · '+p.year:''}</span><h2>${name(p)}</h2><small>${p.stack}</small></div>
      <div><p>${p.d[lang]}</p><div class="links">${p.fragment==='koz'?link(koz,t('Watch the playtest','İlk oynanışı izle')):''}${link(mail(t('Walkthrough request','Prototip inceleme talebi')+' · '+name(p),t('Hi Cahit, I’d like to see how you built ','Merhaba Cahit, ')+name(p)+t('. I’m especially interested in…',' çalışmanı görmek istiyorum. Özellikle merak ettiğim konu…')),t('Request a walkthrough','Sunum iste'),'textlink',arrow)}</div></div></div>
      ${p.fragment==='retiarius'?experiment(t):p.fragment==='neural-dreams'?dreams(t,arrow):''}</article>`).join('')}</div>`;
  return {title,description,body};
}
