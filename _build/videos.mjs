import {SITE} from './content.mjs';
import {routes,projects,demoUrl} from './projects.mjs';

export const watch=id=>'https://youtu.be/'+id;
export const advice='xfay9nXA6Ac', duel='s941Rt5T614', first='7dzJgiPcKS0';
export const twinsCover='/assets/img/videos/twins.jpg', adviceCover='/assets/img/videos/17.jpg';
const items=t=>[
  {id:advice,slug:'17',cover:adviceCover,date:'2026-12-24',duration:'09:39',
   title:'Yapay Zekâ Çağında Yazılıma Başlanır mı? 17 Yıllık Yazılımcıdan 5 Tavsiye',
   category:t('Learning to code','Yazılıma başlamak'),
   headline:t('I’d start by making the character walk.','Önce karakteri yürütürdüm.'),
   summary:t('At 12 I wanted to make my own game. Seventeen years later, I have five pieces of advice for that kid. The first step is still small enough to try tonight.','12 yaşımda kendi oyunumu yapmak istiyordum. 17 yıl sonra o çocuğa beş tavsiyem var. Bu akşam başlasam ilk iş karakteri tıkladığım yere yürütürdüm. Ejderhayı sonra düşünürüz.'),
   jumps:[[112,t('Directing AI','Yapay zekâya yön vermek')],[201,t('What do you bring?','Sen ne katıyorsun?')],[330,t('Picking a model','Model seçimi')],[394,t('Sharing code','Açık kaynak')],[463,t('Automating the coffee','Kahveyi otomatikleştirmek')]],
   short:['skQhWhIn2Mc','7722857187365719304','DhVRztUBkNa']},
  {id:first,slug:'koz-1',cover:'/assets/img/koz.jpg',date:'2026-12-23',duration:'08:16',
   title:'Ben Uyurken Yapay Zekâ Bir MMORPG Yaptı | KÖZ',
   category:t('KÖZ · Episode 1','KÖZ · 1. bölüm'),
   headline:t('I was thrilled to find a bug.','Bir hata buldum diye sevindim.'),
   summary:t('I asked AI to build a prototype overnight. I started recording to show a friend how it worked. By the end all I cared about was getting my first +1 at the forge.','Gece yapay zekâdan bir oyun yapmasını istedim. Sabah bir arkadaşıma göstermek için kayda girdim. Bir baktım kurt kesiyorum, demirci için altın biriktiriyorum.'),
   jumps:[[51,t('Pick a character','Karakter seçimi')],[168,t('The wall bug','Duvar hatası')],[180,t('Graphics settings','“Oha” grafik ayarı')],[394,t('Night market','Gece pazarı')]],
   short:['Dt9qxgwzt5Q','7722554670924729608','DhTLqtghsSu']},
  {id:duel,slug:'koz-2',cover:twinsCover,date:'2026-12-25',duration:'21:16',
   title:'Yapay Zekâyla Yaptığım Oyunda Bana Bile Torpil Yok | KÖZ',
   category:t('KÖZ · Episode 2','KÖZ · 2. bölüm'),
   headline:t('Then my twin logged in.','Sonra ikizim oyuna girdi.'),
   summary:t('I challenged Tepegöz at level 10. Then my twin Mücahit joined the game. I even gave him gear before the duel. You can guess how well I’d thought that through.','10. seviyede gidip Tepegöz’e kafa tuttum. Sonra ikizim Mücahit geldi. Bir de düellodan önce kendi elimle rakibime eşya verdim. Kardeşine acır insan!'),
   jumps:[[361,t('First tournament','İlk turnuva')],[670,'Tepegöz'],[906,t('Twin duel','İkiz düellosu')],[1012,t('Trade and hunt','Takas ve av')],[1216,t('No potions','İksirsiz rövanş')]],
   short:['AzNaFeePjAY','7723082885980343570','DhW2SIABvOv']},
];

export function videos(L,{layout,link}) {
  const {htmlLang:lang,t}=L, films=items(t), play=demoUrl(projects.find(p=>p.page==='koz'),lang);
  const title=t('Videos | Cahit Karahan · Building games and working with AI','Videolar | Cahit Karahan · Oyun geliştirme ve yapay zekâ');
  const description=t('Watch my first KÖZ playtest, a duel with my twin and five lessons from 17 years of writing software. Turkish videos with an English chapter guide.','17 yıllık yazılım deneyiminden beş tavsiye, KÖZ’ün ilk sabahı ve ikizimle düello. Videoları izle, merak ettiğin dakikaya geç ya da oyunu dene.');
  const body=`<div class="wrap films">
    <header class="film-intro"><div><span class="kicker">Cahit Karahan · YouTube</span><h1>${t('Videos','Videolar')}<em>.</em></h1></div>
    <div><p>${t('Curious about coding with AI? Start with the five lessons. Here for the game? Jump to the first hunt or meet my twin at 15:06. Audio and captions are in Turkish.','Yazılıma nereden başlayacağını düşünüyorsan ilk videodaki beş tavsiyeye bak. KÖZ için geldiysen ilk ava çıkabilir ya da doğrudan 15:06’daki düelloya geçebilirsin.')}</p>${link(SITE.youtube,t('Visit my channel','Kanalıma git'))}</div></header>
    <nav class="film-index" aria-label="${t('Choose a video','Video seç')}">${films.map(f=>`<a href="#${f.slug}">${f.category} ↓</a>`).join('')}</nav>
    ${films.map((f,i)=>`<article class="film-row" id="${f.slug}">
      <a class="film-cover" href="${watch(f.id)}" aria-label="${t('Watch','İzle')} · ${f.category}"><img src="${f.cover}" width="${i===2?1672:1920}" height="${i===2?941:1080}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}><span>▶ ${f.duration}</span></a>
      <div><div class="kicker">${f.category}</div><h2>${f.headline}</h2><p>${f.summary}</p>
      <div class="links">${link(watch(f.id),t('Watch on YouTube','YouTube’da izle'),'btn pri')}${i?link(play,t('Play KÖZ','KÖZ’ü oyna')):link(routes.teams[lang],t('How I mentor','Nasıl öğretiyorum?'))}</div>
      <div class="chapters">${f.jumps.map(([time,label])=>`<a href="${watch(f.id)}?t=${time}"><time datetime="PT${time}S">${new Date(time*1000).toISOString().slice(14,19)}</time>${label} <span aria-hidden="true">↗</span></a>`).join('')}</div>
      <div class="reel-links">${t('Short clip','Kısa kesit')}${[['Shorts','https://youtube.com/shorts/'],['TikTok',SITE.tiktok+'/video/'],['Reels',SITE.instagram+'reel/']].map(([n,u],k)=>`<a aria-label="${f.category} · ${n}" href="${u+f.short[k]+(k===2?'/':'')}">${n} ↗</a>`).join('')}</div></div></article>`).join('')}
    <div class="links film-end">${link(routes.koz[lang]+'#gallery',t('Explore KÖZ in eight frames','Sekiz karede KÖZ'))}${link(routes.demos[lang],t('Try my projects','Projeleri dene'))}${link(L.path+'#contact',t('Work with me','Birlikte çalışalım'))}</div>
  </div>`;
  return layout(L,'videos',title,description,body,{'@type':'ItemList',name:title,itemListElement:films.map((f,i)=>({
    '@type':'ListItem',position:i+1,item:{'@type':'VideoObject',name:f.title,url:watch(f.id),inLanguage:'tr',description:f.summary,thumbnailUrl:SITE.origin+f.cover,uploadDate:f.date,duration:'PT'+Number(f.duration.slice(0,2))+'M'+Number(f.duration.slice(-2))+'S',embedUrl:'https://www.youtube.com/embed/'+f.id,creator:{'@id':SITE.origin+'/#person'}}
  }))});
}
