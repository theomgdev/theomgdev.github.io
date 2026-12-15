import {readFileSync} from 'node:fs';

function work(fragment,name,group,year,stack,en,tr) {
  return {fragment,name,group,year,stack,d:{en,tr},page:'lab',wip:true,localized:fragment==='jev-order'?'Jev · Seçenek sırası':name};
}

export const prototypes = [
  work('retiarius','Retiarius','lab','2026','PyTorch · MNIST',
    'I tested whether a network of 16 small modules could keep reading handwritten digits when parts failed. The answer depended on what failed.',
    '16 küçük modülden oluşan bir ağın, bazı parçaları devre dışı kaldığında el yazısı rakamları okuyup okuyamadığını ölçtüm. Sonuç, hangi parçanın bozulduğuna göre değişti.'),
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

export function notebook({t,htmlLang:lang},{mail,archive,link,arrow}) {
  const title=t('Prototypes & experiments','Prototipler ve deneyler');
  const description=t('A selection of my private prototypes and unfinished experiments. Ask for a walkthrough of the parts that interest you.',
    'Özel prototiplerimden ve henüz tamamlanmamış deneylerimden bir seçki. Merak ettiğin bir çalışmanın hangi aşamaya geldiğini birlikte inceleyebiliriz.');
  const name=p=>t(p.name,p.localized);
  const body=`<div class="wrap section notes"><a class="kicker" href="${archive}">${t('Project archive','Proje arşivi')} / WIP</a>
    <h1>${title}<em>.</em></h1><p class="lead">${description}</p>
    <nav class="note-index" aria-label="${t('Prototypes','Prototipler')}">${prototypes.map(p=>`<a href="#${p.fragment}">${name(p)}</a>`).join('')}</nav>
    ${prototypes.map((p,i)=>`<article id="${p.fragment}"><div class="note-line"><div>
      <span class="kicker">WIP${p.year?' · '+p.year:''}</span><h2>${name(p)}</h2><small>${p.stack}</small></div>
      <div><p>${p.d[lang]}</p><div class="links">${link(mail(t('Walkthrough request','Prototip inceleme talebi')+' · '+name(p),t('Hi Cahit, I’d like to see how you built ','Merhaba Cahit, ')+name(p)+t('. I’m especially interested in…',' çalışmanı görmek istiyorum. Özellikle merak ettiğim konu…')),t('Request a walkthrough','Sunum iste'),'textlink',arrow)}</div></div></div>
      ${i===0?experiment(t):''}</article>`).join('')}</div>`;
  return {title,description,body};
}
