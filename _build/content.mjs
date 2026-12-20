export const SITE = {
  origin: 'https://theomgdev.github.io',
  name: 'Cahit Karahan',
  handle: 'theomgdev',
  email: 'cksoftwaresystems@gmail.com',
  github: 'https://github.com/theomgdev',
  linkedin: 'https://www.linkedin.com/in/omgdev/',
  instagram: 'https://www.instagram.com/dynamitemuhendis/',
  youtube: 'https://www.youtube.com/@cahitkarahan2720',
  x: 'https://x.com/dynamicmuhendis',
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
};

export const RESEARCH = [
  { name: 'Aleph', url: gh('Aleph'), tag: { en: 'LLM', tr: 'LLM' }, d: {
    en: 'A language model that is one matrix. Frozen sparse ternary token codes take the embedding and output head from 4,194,304 trainable parameters to 4,609, which is 910× less.',
    tr: 'Tek bir matristen ibaret bir dil modeli. Dondurulmuş seyrek üçlü token kodları, gömme ve çıkış katmanını 4.194.304 eğitilebilir parametreden 4.609\'a indiriyor; 910 kat daha az.' } },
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
];

export const PAPERS = [
  { name: 'Unified Theory of Intelligence', date: { en: 'August 2025', tr: 'Ağustos 2025' }, url: live('UTI'), src: gh('UTI'), d: {
    en: 'Seven experiments on correlation learning. At 800 neurons my rule recalled 9 patterns in a loop. Centred Hebb recalled 195.',
    tr: 'Korelasyonla öğrenme üzerine yedi deney. 800 nöronla benim kuralım 9 örüntülük, merkezlenmiş Hebb ise 195 örüntülük bir döngüyü hatırladı.' } },
  { name: 'Evolvable Modular Neural Systems', date: { en: 'June 2025', tr: 'Haziran 2025' }, url: live('EMNS'), src: gh('EMNS'), d: {
    en: 'Can evolution identify important weights? In my control experiment, even unused parameters developed resistance to mutation.',
    tr: 'Evrim önemli ağırlıkları ayırt edebiliyor mu? Kontrol deneyimde kullanılmayan parametreler bile mutasyona direnç geliştirdi.' } },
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
  { name: 'Trade Evo Lab', url: live('Trade-Evo-Lab'), src: gh('Trade-Evo-Lab'), tag: { en: 'Chart prototype', tr: 'Grafik prototipi' }, d: {
    en: 'Inspect the four prices behind each candlestick. I built this chart prototype with 15 simulated periods and a sortable table you can export as CSV.',
    tr: 'Her mumun arkasındaki dört fiyatı incele. Bu grafik prototipinde 15 örnek dönem kullandım. Tabloyu sıralayabilir ve CSV olarak indirebilirsin.' } },
  { name: 'WebRTC Sunucusuz Chat', url: live('WebRTC-Sunucusuz-Chat'), src: gh('WebRTC-Sunucusuz-Chat'), art: 'p2p', tag: { en: 'Peer to peer', tr: 'Eşten eşe' }, d: {
    en: 'Pair two browsers by QR code or text and chat over WebRTC. No sign-up required.',
    tr: 'İki tarayıcıyı karekod veya metinle eşleştir ve WebRTC üzerinden sohbet et. Üyelik gerekmiyor.' } },
  { name: 'BaşarSoft OL', url: live('sample-ol'), src: gh('sample-ol'), art: 'map', tag: { en: 'GIS', tr: 'CBS' }, d: {
    en: 'I built a mapping workspace for BaşarSoft with OpenLayers and an ASP.NET API. Inspect coordinates, query line records and draw on the same map. The browser demo saves locally and exports GeoJSON.',
    tr: 'BaşarSoft için OpenLayers ve ASP.NET API ile bir harita çalışma alanı geliştirdim. Aynı haritada çizim yapabilir, kayıtları sorgulayabilir ve koordinatları inceleyebilirsin. Demo verileri tarayıcıda saklar ve GeoJSON olarak dışa aktarır.' } },
];

export const TOOLS = [
  { name: 'who-put-this-here', src: gh('who-put-this-here'), url: live('who-put-this-here'), d: {
    en: 'Does an agent follow a rule when a loophole would pay off? Four experiments, a formal model and the code to repeat the tests.',
    tr: 'Bir ajan, kuraldaki boşluğu kullanmak kazançlı olduğunda kurala uyar mı? Dört deney, matematiksel model ve testleri tekrarlamak için kod.' } },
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

export const STACK = [
  { k: { en: 'Research', tr: 'Araştırma' }, v: 'Python · PyTorch · CUDA · Transformers · 4-bit quantization · evolutionary methods' },
  { k: { en: 'Product', tr: 'Ürün' }, v: 'React · TypeScript · JavaScript · Node.js · PHP · WordPress · WooCommerce · MySQL · ASP.NET' },
  { k: { en: 'Games & graphics', tr: 'Oyun ve grafik' }, v: 'C# · Unity · Blender · 3ds Max · Photoshop · GIMP · Illustrator · After Effects' },
  { k: { en: 'Markets & automation', tr: 'Piyasa ve otomasyon' }, v: 'Pine Script · Solidity · Google Ads Scripts · AutoIt · Win32' },
];
