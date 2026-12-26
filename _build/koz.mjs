import { galleryKoz } from './koz-gallery.mjs';
import { watch, duel, twinsCover } from './videos.mjs';
import { SITE } from './content.mjs';
import { routes, demoUrl, projects } from './projects.mjs';

const video='https://youtu.be/7dzJgiPcKS0';
const tik=SITE.tiktok+'/video/';
const fullTik=tik+'7722557339185859858';
const cover='/assets/img/koz.jpg';
const game=projects.find(p=>p.page==='koz');
export const kozShot=lang=>'/assets/img/demos/koz'+(lang==='tr'?'-tr':'')+'.jpg';
const titleScreen=(lang,alt,loading='lazy')=>`<a href="${demoUrl(game,lang)}"><img src="${kozShot(lang)}" width="1280" height="720" alt="${alt}" loading="${loading}"></a>`;
export function screening({t,htmlLang:lang}) {
  return `<article class="screening">
    <a href="${routes.koz[lang]}#gallery"><img src="/assets/img/koz/gece-koy.jpg" width="1600" height="900" loading="lazy" alt="${t('Village lights · See eight frames from KÖZ','Köy ışıkları · Sekiz karede KÖZ’ü keşfet')}"></a><div><span class="kicker">KÖZ · MMORPG · ${t('Open beta','Açık beta')}</span>
    <h3>${t('I gave my twin gear. Then we dueled.','İkizime eşya verdim. Sonra düelloya girdik.')}</h3>
    <p>${t('I wanted a fair fight. I may have been a little too generous. Try my game in your browser or watch what happened.','Düello adil olsun istedim. Galiba biraz fazla cömert davrandım. Sen de tarayıcıdan oyuna gir ya da başıma gelenleri izle.')}</p>
    <div class="links"><a class="btn pri" href="${demoUrl(game,lang)}">${t('Play KÖZ','KÖZ’ü oyna')} ↗</a>
    <a class="textlink" href="${routes.koz[lang]}#twins">${t('Watch the duel','Düelloyu izle')} →</a></div></div></article>`;
}

export function kozPage(L,{layout,link,ver}) {
  const {t,htmlLang:lang}=L;
  const play=demoUrl(game,lang);
  const title=t('KÖZ | Play the free browser MMORPG in open beta · Cahit Karahan','KÖZ | Ücretsiz tarayıcı MMORPG’si açık betada · Cahit Karahan');
  const description=t('Play KÖZ, a free online RPG inspired by Central Asian folklore. Join the open beta in your browser without signing up, or watch me duel my twin.','Orta Asya masallarından ilham alan çevrim içi rol yapma oyunu KÖZ’ün açık betasına katıl. Kayıt olmadan tarayıcıda ücretsiz oyna veya ikizimle düellomuzu izle.');
  const cuts=[
    [168,t('The wall that made my day','Hata buldum diye sevindim'),t('Good. There’s still some work left for me.','Oh be, bize de biraz iş kalsın.'),'16VI1vFQIiY','7722555588411952402','DhTL2Q5Bv_3'],
    [180,t('“Whoa.”','“Oha.”'),t('I change a graphics setting and lose my train of thought.','Grafik ayarını değiştirince ne diyeceğimi unutuyorum.'),'Dt9qxgwzt5Q','7722554670924729608','DhTLqtghsSu'],
    [394,t('There goes 720 gold','Gitti 720 altın'),t('A stop at the night market before I try my luck at the forge.','Demircide şansımı denemeden önce gece pazarına uğruyorum.'),'mqka7n8QL0w','7722555139445230866','DhTL2Sxhs_2']
  ];
  const time=s=>new Date(s*1000).toISOString().slice(14,19);
  const jump=(s,name)=>`<a class="skipto" href="${video}?t=${s}"><time datetime="PT${s}S">${time(s)}</time> ${name}</a>`;
  const body=`<article class="wrap reel">
    <div class="first-take"><div>
      <span class="kicker">MMORPG · ${t('Open beta','Açık beta')}</span>
      <h1>KÖZ</h1>
      <p>${t('The road out of Demirkapı leads to your first wolf hunt. Spend your gold at the night market, then take your chances at the forge.','Demirkapı’dan çıkıp ilk kurt avına katıl. Kazandığın altınla gece pazarına uğra, sonra demircide şansını dene.')}</p>
      <div class="links">${link(play,t('Play KÖZ','KÖZ’ü oyna'),'btn pri')}${link('#twins',t('Watch the duel','Düelloyu izle'))}${link('#gallery',t('Gallery','Galeri'))}${link('https://theomgdev.itch.io/koz','itch.io')}</div>
      <p class="beta-note">${t('Free in your browser. No sign-up. Return on the same site and browser to find your character. The first pilot server held 50 players.','Tarayıcıda ücretsiz. Kayıt gerekmiyor. Kahramanına dönmek için aynı siteyi ve tarayıcıyı kullan. İlk pilot sunucu 50 kişilikti.')}</p>
    </div><figure>${titleScreen(lang,t('Open KÖZ · Children of the Sky Anvil','KÖZ’ü aç · Gök Örs’ün Çocukları'),'eager')}</figure></div>
    <div class="first-take pilot" id="twins"><div>
      <span class="kicker">25.12.2026 · 21:16</span>
      <h2>${t('A rematch with my twin. No potions.','İkizimle rövanş. Bu kez iksir yok.')}</h2>
      <p>${t('At level 10 I went after a level 24 Tepegöz. Then my twin Mücahit joined me. We traded gear, went hunting and settled on one rule for the rematch.','10. seviyede gidip 24. seviye Tepegöz’e sataştım. Sonra ikizim Mücahit geldi. Takas yaptık, ava çıktık, rövanşın kuralını da koyduk.')}</p>
      <div class="links">${link(watch(duel)+'?t=906',t('15:06 · Watch the duel','15:06 · Düelloyu izle'),'btn pri')}${link(routes.videos[lang]+'#koz-2',t('All chapters','Bölüm başlıkları'))}</div>
    </div><figure><a href="${watch(duel)}"><img src="${twinsCover}" width="1672" height="941" alt="${t('Watch the full second session on YouTube','İkinci oynanışın tamamını YouTube’da izle')}" loading="lazy"></a>
    <figcaption>${t('Full episode · Turkish audio','Tam bölüm · Türkçe ses')}</figcaption></figure></div>
    ${galleryKoz(L)}
    <script defer src="/assets/koz-gallery.js?v=${ver('assets/koz-gallery.js')}"></script>
    <div class="first-take pilot" id="first-run"><div>
      <span class="kicker">23.12.2026 · 08:16</span>
      <h2>${t('It started with my brother.','Her şey abimin bir sorusuyla başladı.')}</h2>
      <p>${t('My older brother and I were talking about Metin2 and Knight Online when he asked, “Why don’t you make one?”','Abimle Metin2 ve Knight Online’dan konuşuyorduk. “Sen niye böyle bir şey yapmıyorsun?” dedi.')}</p>
      <p>${t('Before bed I asked AI to research what people loved about those games and build one. Next morning I hit record to show a friend what happened.','Yatmadan önce yapay zekâdan insanların bu oyunlarda neyi sevdiğini araştırıp bir oyun yapmasını istedim. Sabah bir arkadaşıma göstermek için kayda girdim.')}</p>
      <div class="links">${link(video,t('Watch on YouTube','YouTube’da izle'),'btn pri')}${link(fullTik,'TikTok')}</div>
    </div><figure><a href="${video}"><img src="${cover}" width="1920" height="1080" alt="${t('Watch the first session on YouTube','YouTube’da ilk oynanışı izle')}" loading="lazy"></a>
    <figcaption>${t('First playtest · Turkish audio and captions','İlk oynanış · Türkçe ses ve altyazı')}</figcaption></figure></div>
    <h2>${t('Three moments from the first run','İlk sabahın üç anı')}</h2>
    <p>${t('Choose a time to start there in the full video, or pick a short clip.','Dakikaya dokunursan tam video o andan başlar. Kısa kesitler de hemen yanında.')}</p>
    ${cuts.map(([s,name,note,yt,tt,ig])=>`<section class="cut"><div><h3>${jump(s,name)}</h3><p>${note}</p></div>
    <div class="takes">${[['Shorts','https://youtube.com/shorts/'+yt],['Reels',SITE.instagram+'reel/'+ig+'/'],['TikTok',tik+tt]].map(([network,url])=>`<a href="${url}" aria-label="${network} · ${name}">${network} ↗</a>`).join('')}</div></section>`).join('')}
    <div class="ending"><div><h2>${t('Somewhere along the way I stopped testing.','Bir yerde test etmeyi bıraktım.')}</h2>
    <p>${t('I was supposed to be looking for bugs. All I wanted to know was whether the blacksmith would give me that +1.','Güya hatalara bakacaktım. Aklımda tek soru kaldı. Demirci o +1’i basacak mı?')}</p>
    <div class="takes">${jump(201,t('First hunt','İlk av'))}${jump(297,t('Kor Taşı','Kor Taşı'))}${jump(448,t('The blacksmith','Demirci'))}</div></div>
    <div><h2>${t('Found a bug?','Sen de bir hata mı buldun?')}</h2><p>${t('Tell me where you were and what you did just before it happened. I’ll try to reproduce it.','Neredeydin, hemen öncesinde ne yaptın? Yazarsan aynı adımları ben de deneyeyim.')}</p>
    ${link('mailto:'+SITE.email+'?subject='+encodeURIComponent(t('KÖZ beta feedback','KÖZ beta geri bildirimi')),t('Send feedback','Geri bildirim gönder'))}
    <div class="links">${link(play,t('Play KÖZ','KÖZ’ü oyna'),'btn pri')}${link(routes.sancak[lang],t('Explore Sancak (18+)','Sancak’ı keşfet (18+)'))}</div></div></div>
    <div class="takes follow">${t('More from Cahit','Cahit’i takip et')} ${['YouTube','Instagram','TikTok'].map(n=>`<a rel="me" href="${SITE[n.toLowerCase()]}">${n} ↗</a>`).join('')}</div>
  </article>`;
  return layout(L,'koz',title,description,body,{
    '@type':'VideoGame','@id':game.demo+'#game',name:'KÖZ',description,url:game.demo,image:SITE.origin+kozShot(lang),
    gamePlatform:'Web browser',genre:'MMORPG',inLanguage:['tr','en'],isAccessibleForFree:true,playMode:'https://schema.org/MultiPlayer',
    author:{'@id':SITE.origin+'/#person'},potentialAction:{'@type':'PlayAction',target:play},
    video:[{'@type':'VideoObject',name:'Yapay Zekâyla Yaptığım Oyunda Bana Bile Torpil Yok | KÖZ',
    description:t('I take on Tepegöz and duel my twin in KÖZ.','KÖZ’de Tepegöz’e meydan okuyup ikizimle düelloya giriyorum.'),
    thumbnailUrl:SITE.origin+twinsCover,url:watch(duel),embedUrl:'https://www.youtube.com/embed/'+duel,
    uploadDate:'2026-12-25',duration:'PT21M16S',inLanguage:'tr',creator:{'@id':SITE.origin+'/#person'}},
    {'@type':'VideoObject',name:'Ben Uyurken Yapay Zekâ Bir MMORPG Yaptı | KÖZ',description:t('My first morning in KÖZ, from the wall bug to my first +1.','KÖZ’de duvar hatasından ilk +1’e uzanan ilk sabahım.'),thumbnailUrl:SITE.origin+cover,
    url:video,sameAs:fullTik,embedUrl:'https://www.youtube.com/embed/7dzJgiPcKS0',uploadDate:'2026-12-23',
    duration:'PT8M16S',inLanguage:'tr',creator:{'@id':SITE.origin+'/#person'}}]
  });
}
