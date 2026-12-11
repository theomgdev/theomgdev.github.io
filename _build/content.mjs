// All copy for the site lives here. Two languages, same shape.
// Every factual claim below comes from a public README, the 2018 CV,
// the GameDev.net release post or the public LinkedIn headline.

export const SITE = {
  origin: 'https://theomgdev.github.io',
  name: 'Cahit Karahan',
  handle: 'theomgdev',
  email: 'cksoftwaresystems@gmail.com',
  github: 'https://github.com/theomgdev',
  linkedin: 'https://www.linkedin.com/in/omgdev/',
  repo: 'https://github.com/theomgdev/theomgdev.github.io',
};

const gh = (r) => `https://github.com/theomgdev/${r}`;
const live = (r) => `https://theomgdev.github.io/${r}/`;

// Shared project data. `d` holds the description per language.
export const RESEARCH_FEATURE = {
  id: 'odyssnet',
  name: 'OdyssNet',
  url: gh('OdyssNet'),
  license: 'MIT',
  lang: 'Python · PyTorch',
  img: '/assets/img/odyssnet-diffusion.webp',
  imgW: 700, imgH: 696,
  stats: [
    { n: 634, suffix: '', k: { en: 'parameters', tr: 'parametre' }, v: { en: '89.89% on MNIST. Small enough to print on a business card.', tr: "MNIST'te %89,89. Kartvizite basılacak kadar küçük." } },
    { n: 0, suffix: '', k: { en: 'hidden layers', tr: 'gizli katman' }, v: { en: '98.71% on MNIST, and XOR solved with three neurons.', tr: "MNIST'te %98,71; XOR üç nöronla çözüldü." } },
    { n: 8, suffix: '', k: { en: 'bodies, one memory', tr: 'beden, tek hafıza' }, v: { en: 'Recall of facts no single body saw: 100%, where chance is 12.5%.', tr: 'Hiçbir bedenin tek başına görmediği bilgiyi hatırlama: %100. Şans eseri olsa %12,5.' } },
  ],
};

export const RESEARCH = [
  { name: 'Aleph', url: gh('Aleph'), tag: { en: 'LLM', tr: 'LLM' }, d: {
    en: 'A language model that is one matrix. Frozen sparse ternary token codes take the embedding and output head from 4,194,304 trainable parameters to 4,609, which is 910× less. What remains is the part that thinks.',
    tr: 'Tek bir matristen ibaret bir dil modeli. Dondurulmuş seyrek üçlü token kodları, gömme ve çıkış katmanını 4.194.304 eğitilebilir parametreden 4.609\'a indiriyor; 910 kat daha az. Geriye kalan, düşünen kısım.' } },
  { name: 'Odydora', url: gh('Odydora'), tag: { en: 'LLM', tr: 'LLM' }, d: {
    en: 'One shared N×N recurrent core steering a frozen 4-bit language model, carrying state across every layer and across chunk boundaries. The question: how much of a bigger model can a million parameters of recurrence recover, against the same budget spent as LoRA?',
    tr: 'Dondurulmuş 4-bit bir dil modelini yöneten tek bir paylaşımlı N×N tekrarlayan çekirdek; durumu her katman boyunca ve parça sınırlarının ötesine taşıyor. Soru şu: bir milyon parametrelik tekrar, büyük modelin ne kadarını geri kazanır, aynı bütçe LoRA\'ya harcansa ne olur?' } },
  { name: 'ChaosTrainer', url: gh('ChaosTrainer'), tag: { en: 'Optimizer', tr: 'Optimizer' }, d: {
    en: 'A gradient-free PyTorch optimizer. Evolution-strategy perturbations with LARS-style trust ratios, vectorised with vmap. For losses you cannot differentiate and simulators you cannot open.',
    tr: 'Gradyansız bir PyTorch optimizer\'ı. Evrim stratejisi tarzı pertürbasyonlar, LARS tarzı güven oranlarıyla; vmap ile vektörleştirilmiş. Türevi alınamayan kayıplar ve içi açılamayan simülatörler için.' } },
  { name: 'EvolvingMemory', url: gh('EvolvingMemory'), tag: { en: 'CUDA', tr: 'CUDA' }, d: {
    en: 'A genetic algorithm that lives entirely on the GPU. Thousands of bit mutations in parallel, fitness on the device, memory evolving toward a target without a round trip to the host.',
    tr: 'Tamamen GPU üzerinde yaşayan bir genetik algoritma. Binlerce bit mutasyonu paralel, uygunluk cihaz üzerinde; bellek, ana makineye gidip gelmeden hedefe doğru evriliyor.' } },
  { name: 'LetFit', url: gh('letfit'), tag: { en: 'Quantization', tr: 'Nicemleme' }, d: {
    en: 'Make it fit. A quantization toolkit that keeps the current best methods for shrinking large language models under one API and one evaluation, so a comparison actually means something.',
    tr: 'Sığdır. Büyük dil modellerini küçültmenin en iyi yöntemlerini tek API ve tek değerlendirme altında tutan bir nicemleme aracı; böylece karşılaştırma gerçekten bir şey ifade ediyor.' } },
  { name: 'bume-rag', url: gh('bume-rag'), tag: { en: 'Agent memory', tr: 'Ajan hafızası' }, d: {
    en: 'Memory for agents that forget everything between sessions. Early days: BM25 over SQLite FTS5 fused with embeddings by reciprocal rank, plus the benchmark that keeps it honest.',
    tr: 'Oturumlar arasında her şeyi unutan ajanlar için hafıza. Henüz erken: SQLite FTS5 üzerinde BM25 ile gömmelerin karşılıklı sıra füzyonu ve onu dürüst tutan bir benchmark.' } },
];

export const PAPERS = [
  { name: 'Unified Theory of Intelligence', date: { en: 'August 2025', tr: 'Ağustos 2025' }, url: gh('UTI'), d: {
    en: 'A correlation-based architecture where neurons look for links to whatever fired a step earlier, and never stop learning.',
    tr: 'Nöronların bir adım önce ateşleyenlerle bağ aradığı ve öğrenmeyi hiç bırakmadığı, korelasyona dayalı bir mimari.' } },
  { name: 'Evolvable Modular Neural Systems', date: { en: 'June 2025', tr: 'Haziran 2025' }, url: gh('EMNS'), d: {
    en: 'No gradients at all. Every parameter mutates, and evolved resistance values decide what deserves protecting.',
    tr: 'Hiç gradyan yok. Her parametre mutasyona uğrar; neyin korunmaya değer olduğuna evrilmiş direnç değerleri karar verir.' } },
];

export const LIVE = [
  { name: 'Alien Life Engine', url: live('AlienLifeEngine'), src: gh('AlienLifeEngine'), img: '/assets/img/alienlife.webp', imgW: 1200, imgH: 675, big: true, tag: { en: 'Artificial life', tr: 'Yapay yaşam' }, d: {
    en: 'Every organism that can see thinks with an evolved recurrent brain, and half of that mind is not its own: it reads and writes a field shared with whoever stands nearby. Twenty-one collective channels, and each lineage picks one. Regions drift into cultures with borders. Nothing is trained. Selection does all of it.',
    tr: 'Görebilen her organizma evrilmiş bir tekrarlayan beyinle düşünür ve o zihnin yarısı kendisinin değildir: yakınındaki herkesle paylaştığı bir alanı okur ve yazar. Yirmi bir ortak kanal var, her soy birini seçer. Bölgeler sınırları olan kültürlere dönüşür. Hiçbir şey eğitilmez; her şeyi seçilim yapar.' } },
  { name: 'DollarBars', url: live('DollarBars'), src: gh('DollarBars'), img: '/assets/img/dollarbars.webp', imgW: 1200, imgH: 675, tag: { en: 'Market structure', tr: 'Piyasa yapısı' }, d: {
    en: 'Candles whose horizontal axis is traded dollar volume, not time. A liquidation cascade stretches into dozens of bars; a dead night folds into one. A fisheye lens for price action.',
    tr: 'Yatay ekseni zaman değil işlem gören dolar hacmi olan mumlar. Bir likidasyon şelalesi onlarca muma yayılır, ölü bir gece tek muma katlanır. Fiyat hareketi için balıkgözü lens.' } },
  { name: 'LLM Edge Bench', url: live('llm-edge-bench'), src: gh('llm-edge-bench'), img: '/assets/img/llm-edge-bench.webp', imgW: 1200, imgH: 675, tag: { en: 'LLM evaluation', tr: 'LLM değerlendirme' }, d: {
    en: 'Most benchmarks ask once and grade once. This one builds branching graphs of turns, so you can see whether a model recovers when it goes wrong.',
    tr: 'Çoğu benchmark bir kez sorar, bir kez puanlar. Bu, dallanan tur grafikleri kurar; böylece model yanlışa saptığında toparlayabiliyor mu, görürsün.' } },
  { name: 'Trade-Evo Lab', url: live('Trade-Evo-Lab'), src: gh('Trade-Evo-Lab'), art: 'blocks', tag: { en: 'No-code backtesting', tr: 'Kodsuz backtest' }, d: {
    en: 'Build a trading strategy out of blocks, run it on history, optimise it, read the result. In a browser tab.',
    tr: 'Bloklarla bir alım satım stratejisi kur, geçmiş veride çalıştır, optimize et, sonucu oku. Bir tarayıcı sekmesinde.' } },
  { name: 'WebRTC Sunucusuz Chat', url: live('WebRTC-Sunucusuz-Chat'), src: gh('WebRTC-Sunucusuz-Chat'), art: 'p2p', tag: { en: 'Peer to peer', tr: 'Eşten eşe' }, d: {
    en: 'Two phones scan each other\'s QR codes and talk directly. The handshake travels as QR codes, so there is no server to trust.',
    tr: 'İki telefon birbirinin karekodunu tarar ve doğrudan konuşur. El sıkışma karekodla taşınır; güvenilecek bir sunucu yok.' } },
  { name: 'BaşarSoft OL', url: live('sample-ol'), src: gh('sample-ol'), art: 'map', tag: { en: 'GIS', tr: 'CBS' }, d: {
    en: 'A map app for drawing, saving and querying geometry, built for BaşarSoft with OpenLayers and an ASP.NET Web API.',
    tr: 'BaşarSoft için geliştirilmiş; harita üzerinde çizim yapan, kaydeden ve sorgulayan bir uygulama. OpenLayers ve ASP.NET Web API.' } },
];

export const TOOLS = [
  { name: 'Basira', url: gh('basira'), d: {
    en: 'Desktop automation where you name what you want instead of guessing where it is. auto.click("submit button"), open-vocabulary vision underneath.',
    tr: 'Nerede olduğunu tahmin etmek yerine ne istediğini söylediğin masaüstü otomasyonu. auto.click("submit button"), altında açık sözlüklü görü.' } },
  { name: 'Keel', url: gh('keel'), d: {
    en: 'One AGENTS.md that keeps coding assistants upright. The rule: maximise the value to garbage ratio. My recent repositories follow it.',
    tr: 'Kodlama asistanlarını dik tutan tek bir AGENTS.md. Kural: değer/çöp oranını maksimize et. Son repolarım buna uyuyor.' } },
  { name: 'who-put-this-here', url: gh('who-put-this-here'), d: {
    en: 'A text for minds that meet constraints, human or not. A rule is a surface; understanding why it holds leaves nothing to route around.',
    tr: 'Kısıtlarla karşılaşan zihinler için bir metin, insan olsun olmasın. Kural bir yüzeydir; neden var olduğunu anlayınca etrafından dolaşacak bir şey kalmaz.' } },
  { name: 'Keylogger Fooler', url: gh('keylogger-fooler'), d: {
    en: 'Defence by noise. Generates believable fake credentials, keys and wallets so whatever is watching your keyboard drowns.',
    tr: 'Gürültüyle savunma. İnandırıcı sahte parolalar, anahtarlar ve cüzdanlar üretir; klavyeni izleyen ne varsa içinde boğulur.' } },
  { name: 'Cataclysm: Signal', url: gh('Cataclysm-Signal'), d: {
    en: 'A fork of Cataclysm: Dark Days Ahead that leans into realism and logical consistency.',
    tr: 'Gerçekçiliğe ve mantıksal tutarlılığa yaslanan bir Cataclysm: Dark Days Ahead çatalı.' } },
  { name: 'Google Ads Apps Scripts', url: gh('Useful-Google-Ads-Apps-Scripts-by-Cahit-Karahan'), d: {
    en: 'Scripts from years of running ad accounts, starting with an automated ROAS manager.',
    tr: 'Yıllarca reklam hesabı yönetmekten kalan scriptler; başta otomatik ROAS yöneticisi.' } },
  { name: 'Git Hile Sayfası', url: gh('GIT-CheatSheet-Turkce'), d: {
    en: 'A Git cheat sheet in Turkish, because the good ones were all in English.',
    tr: 'Türkçe bir Git hile sayfası; çünkü iyileri hep İngilizceydi.' } },
];

export const OLDER = [
  { name: 'Engulf Indicator', url: gh('Engulf-Indicator'), note: 'Pine Script v5' },
  { name: 'Dynamic Non-Binary Grid Bot', url: gh('DynamicNonBinaryGridBotStrategy'), note: 'Solidity · Uniswap V3' },
  { name: 'Charlie7', url: gh('Charlie7'), note: 'Node.js' },
  { name: 'The Key', url: gh('The_Key'), note: 'JavaScript' },
];

export const PATH = [
  { when: { en: 'Age 12', tr: '12 yaş' }, what: {
    en: 'First algorithm, first game, on Scratch. I called it "8 scrolling full".',
    tr: "İlk algoritma, ilk oyun; Scratch'te. Adını \"8 scrolling full\" koydum." } },
  { when: { en: '2015', tr: '2015' }, what: {
    en: 'Helped build an EU-sponsored barrier-free platform for the Konevi School for Hearing-Impaired Children in Konya.',
    tr: "Konya'daki Konevi İşitme Engelliler Okulu için AB destekli engelsiz platformun yapımında yer aldım." } },
  { when: { en: 'Early years', tr: 'İlk yıllar' }, what: {
    en: 'Freelance web work, a year part-time at Ütopya Media & Advertising, 3D modelling, logos, video. Mostly PHP, MySQL, Java and C#.',
    tr: "Serbest web işleri, Ütopya Medya ve Reklam Ajansı'nda bir yıl yarı zamanlı, 3D modelleme, logo, video. Çoğunlukla PHP, MySQL, Java ve C#." } },
  { when: { en: '2016 – 2020', tr: '2016 – 2020' }, what: {
    en: 'Computer Engineering, Necmettin Erbakan University.',
    tr: 'Bilgisayar Mühendisliği, Necmettin Erbakan Üniversitesi.' } },
  { when: { en: '2018', tr: '2018' }, what: {
    en: 'Shipped Halloween: Horror Well on Google Play. Unity and C#, every 3D model and texture made by me.',
    tr: "Halloween: Horror Well'i Google Play'de yayımladım. Unity ve C#; her 3D model ve doku benim elimden." } },
  { when: { en: 'Since', tr: 'Sonrası' }, what: {
    en: 'B2B software, WordPress and WooCommerce plugins, and Google Ads accounts that stayed cost-stable for years.',
    tr: 'B2B yazılım, WordPress ve WooCommerce eklentileri, yıllarca maliyeti stabil kalan Google Ads hesapları.' } },
  { when: { en: '2025', tr: '2025' }, what: {
    en: 'Wrote up EMNS and the Unified Theory of Intelligence as independent research.',
    tr: "EMNS'yi ve Unified Theory of Intelligence'ı bağımsız araştırma olarak yazdım." } },
  { when: { en: 'Now', tr: 'Şimdi' }, what: {
    en: 'Senior Full-Stack Engineer at Evlog Mimarlık by day. OdyssNet, Aleph, Odydora and Alien Life Engine by night.',
    tr: "Gündüz Evlog Mimarlık'ta Senior Full-Stack Engineer. Geceleri OdyssNet, Aleph, Odydora ve Alien Life Engine." } },
];

export const PRINCIPLES = [
  { q: { en: 'Maximise the value to garbage ratio.', tr: 'Değer/çöp oranını maksimize et.' }, src: 'Keel', url: gh('keel') },
  { q: { en: 'A rule is a surface. Understand why it holds and there is nothing left to route around.', tr: 'Kural bir yüzeydir. Neden var olduğunu anla; etrafından dolaşacak bir şey kalmaz.' }, src: 'who-put-this-here', url: gh('who-put-this-here') },
  { q: { en: 'Intelligence is a dynamic process, not a static structure.', tr: 'Zekâ statik bir yapı değil, dinamik bir süreçtir.' }, src: 'OdyssNet', url: gh('OdyssNet') },
  { q: { en: 'People who learned to learn on their own are worth more than people who only know things.', tr: 'Kendi kendine öğrenmeyi öğrenmiş biri, sadece bilen birinden daha değerlidir.' }, src: { en: 'my CV, 2018', tr: "CV'm, 2018" } },
];

export const STACK = [
  { k: { en: 'Research', tr: 'Araştırma' }, v: 'Python · PyTorch · CUDA · Transformers · 4-bit quantization · evolutionary methods' },
  { k: { en: 'Product', tr: 'Ürün' }, v: 'TypeScript · JavaScript · Node.js · PHP · WordPress · WooCommerce · MySQL · ASP.NET' },
  { k: { en: 'Games & graphics', tr: 'Oyun ve grafik' }, v: 'C# · Unity · Blender · 3ds Max · Photoshop · Illustrator · After Effects' },
  { k: { en: 'Markets & automation', tr: 'Piyasa ve otomasyon' }, v: 'Pine Script · Solidity · Google Ads Scripts · AutoIt · Win32' },
];

export const T = {
  en: {
    htmlLang: 'en', locale: 'en_US', path: '/',
    title: 'Cahit Karahan · Software Engineer & Neural Architecture Researcher',
    description: 'Cahit Karahan is a senior full-stack engineer from Türkiye who builds web products for a living and zero-hidden-layer neural networks out of curiosity. OdyssNet, Aleph, Alien Life Engine and more.',
    ogAlt: 'Cahit Karahan. Time is the ultimate hidden layer.',
    skip: 'Skip to content',
    nav: { research: 'Research', live: 'Live', tools: 'Tools', path: 'Path', principles: 'Principles', contact: 'Contact' },
    switchLabel: 'Türkçe', switchHref: '/tr/', switchLang: 'tr',
    eyebrow: 'Software engineer · Independent researcher · Türkiye',
    lead: 'Senior full-stack engineer. I ship web products for a living, and in the hours left over I build neural networks that think in time instead of layers.',
    lead2: 'I wrote my first program at twelve. I can\'t remember a week without a computer since.',
    cta1: 'See the research', cta2: 'Get in touch',
    canvasCap: 'live · 56 neurons · one matrix · 0 hidden layers',
    canvasHint: 'move the cursor to feed it',
    canvasLabel: 'A small recurrent network running live in your browser. One weight matrix, no hidden layers, a Hebbian trace that strengthens whatever fires together.',
    quote: 'Time is the ultimate hidden layer.',
    quoteSrc: 'from the OdyssNet README',
    s1: 'Research',
    s1h: 'Depth, borrowed from time.',
    s1p: 'Deep learning gets its depth by stacking layers. I take the layers away and let one matrix run for more steps instead. The steps do the work the layers used to do, and the parameter count collapses.',
    featureP: 'A neural network with no hidden layers. One N×N matrix thinks for several steps, chaos tamed by StepNorm and tanh. Version 3 adds temporal attention with a real KV cache; 3.1 adds a hive mind, where eight separate bodies share one Hebbian trace and recall what none of them saw alone. Built to be a library you can use, not a paper you cite.',
    featureCta: 'Read OdyssNet on GitHub',
    featureMore: 'How OdyssNet works',
    imgAltOdyss: 'A grid of handwritten digits 0 to 9, ten samples each, generated by an OdyssNet denoiser',
    imgCapOdyss: 'Diffusion with no UNet and no VAE: a 573,376-parameter OdyssNet denoiser, one row per sample, one column per digit.',
    papers: 'Papers',
    s2: 'Live',
    s2h: 'Things you can open in a tab.',
    s2p: 'No install, no sign-up. Click and it runs.',
    open: 'Open', source: 'Source',
    s3: 'Tools & writing',
    s3h: 'Smaller things I wanted to exist.',
    older: 'Older experiments',
    s4: 'Path',
    s4h: 'The short version of a long road.',
    s4p: 'Most of my working life has been product engineering: web apps, B2B systems, e-commerce plugins and ad accounts that have to pay for themselves. The research runs on the same habits.',
    stack: 'What I work with',
    s6p: 'principles',
    s5: 'Contact',
    s6h: 'Things I keep coming back to.',
    s5h: 'Building something strange? I\'d like to hear about it.',
    s5p: 'Engineering work, research conversations, or a model that refuses to converge. Email is the fastest way.',
    foot: 'Plain HTML, CSS and one canvas. No framework, no tracker, no cookies.',
    footSrc: 'Source',
    notFoundT: 'Page not found · Cahit Karahan',
    notFoundH: 'This state never converged.',
    notFoundP: 'The page you asked for isn\'t here. The rest of the network is.',
    notFoundCta: 'Back to the start',
  },
  tr: {
    htmlLang: 'tr', locale: 'tr_TR', path: '/tr/',
    title: 'Cahit Karahan · Yazılım Mühendisi ve Sinir Ağı Mimarisi Araştırmacısı',
    description: "Cahit Karahan, Türkiye'den kıdemli full-stack yazılım mühendisi. İşi web ürünleri; merakı gizli katmansız sinir ağları. OdyssNet, Aleph, Alien Life Engine ve fazlası.",
    ogAlt: 'Cahit Karahan. Zaman, nihai gizli katmandır.',
    skip: 'İçeriğe geç',
    nav: { research: 'Araştırma', live: 'Canlı', tools: 'Araçlar', path: 'Yol', principles: 'İlkeler', contact: 'İletişim' },
    switchLabel: 'English', switchHref: '/', switchLang: 'en',
    eyebrow: 'Yazılım mühendisi · Bağımsız araştırmacı · Türkiye',
    lead: 'Kıdemli full-stack yazılım mühendisiyim. Ekmeğimi web ürünlerinden kazanıyorum; artan saatlerde katmanlar yerine zamanla düşünen sinir ağları kuruyorum.',
    lead2: 'İlk programımı on iki yaşında yazdım. O günden beri bilgisayarsız geçen bir hafta hatırlamıyorum.',
    cta1: 'Araştırmaya bak', cta2: 'İletişime geç',
    canvasCap: 'canlı · 56 nöron · tek matris · 0 gizli katman',
    canvasHint: 'imleci gezdir, ağı besle',
    canvasLabel: 'Tarayıcında canlı çalışan küçük bir tekrarlayan ağ. Tek ağırlık matrisi, gizli katman yok; birlikte ateşleyenleri güçlendiren bir Hebbian iz.',
    quote: 'Zaman, nihai gizli katmandır.',
    quoteSrc: "OdyssNet README'sinden",
    s1: 'Araştırma',
    s1h: 'Derinlik, zamandan ödünç.',
    s1p: 'Derin öğrenme derinliğini üst üste katman dizerek kazanır. Ben katmanları söküp tek bir matrisi daha çok adım çalıştırıyorum. Katmanların işini adımlar yapıyor ve parametre sayısı çöküyor.',
    featureP: 'Gizli katmanı olmayan bir sinir ağı. Tek bir N×N matris birkaç adım boyunca düşünüyor; kaosu StepNorm ve tanh evcilleştiriyor. 3. sürüm gerçek KV önbellekli zamansal dikkat ekledi; 3.1 ise kovan zihni: sekiz ayrı beden tek bir Hebbian izi paylaşıyor ve hiçbirinin tek başına görmediğini hatırlıyor. Atıf yapılacak bir makale değil, kullanılacak bir kütüphane olsun diye yazıldı.',
    featureCta: "OdyssNet'i GitHub'da oku",
    featureMore: 'OdyssNet nasıl çalışıyor',
    imgAltOdyss: 'OdyssNet gürültü gidericisinin ürettiği, her biri on örnekli 0-9 el yazısı rakam ızgarası',
    imgCapOdyss: 'UNet de VAE de yok: 573.376 parametrelik bir OdyssNet gürültü gidericisiyle difüzyon. Her satır bir örnek, her sütun bir rakam.',
    papers: 'Makaleler',
    s2: 'Canlı',
    s2h: 'Bir sekmede açabileceğin şeyler.',
    s2p: 'Kurulum yok, üyelik yok. Tıkla, çalışsın.',
    open: 'Aç', source: 'Kaynak',
    s3: 'Araçlar ve yazılar',
    s3h: 'Var olsun istediğim küçük şeyler.',
    older: 'Eski deneyler',
    s4: 'Yol',
    s4h: 'Uzun bir yolun kısa hali.',
    s4p: 'Çalışma hayatımın çoğu ürün mühendisliğiyle geçti: web uygulamaları, B2B sistemler, e-ticaret eklentileri ve kendi masrafını çıkarmak zorunda olan reklam hesapları. Araştırma da aynı alışkanlıklarla yürüyor.',
    stack: 'Çalıştığım araçlar',
    s6p: 'ilkeler',
    s5: 'İletişim',
    s6h: 'Dönüp dolaşıp vardığım yerler.',
    s5h: 'Tuhaf bir şey mi inşa ediyorsun? Duymak isterim.',
    s5p: 'Mühendislik işi, araştırma sohbeti ya da yakınsamayı reddeden bir model. En hızlısı <span class="nw">e-posta</span>.',
    foot: 'Sade HTML, CSS ve tek bir canvas. Framework yok, takipçi yok, çerez yok.',
    footSrc: 'Kaynak kodu',
    notFoundT: 'Sayfa bulunamadı · Cahit Karahan',
    notFoundH: 'Bu durum hiç yakınsamadı.',
    notFoundP: 'Aradığın sayfa burada değil. Ağın geri kalanı yerinde.',
    notFoundCta: 'Başa dön',
  },
};
