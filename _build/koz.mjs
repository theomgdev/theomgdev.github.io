import { SITE } from './content.mjs';
import { routes } from './projects.mjs';

const video='https://youtu.be/7dzJgiPcKS0';
const tik=SITE.tiktok+'/video/';
const fullTik=tik+'7722557339185859858';
const cover='/assets/img/koz.jpg';
const image=alt=>`<img src="${cover}" width="1920" height="1080" alt="${alt}" loading="lazy">`;
export function screening({t,htmlLang:lang}) {
  return `<a class="screening" href="${routes.koz[lang]}">
    ${image('')}<div><span class="kicker">KÖZ · MMORPG · 08:16</span>
    <h3>${t('I found a bug. I was thrilled.','Hata buldum diye bu kadar sevinilir mi?')}</h3>
    <p>${t('I let AI build a game overnight. By morning I was hunting wolves and saving up for the blacksmith.','Yapay zekâya gece bir oyun yaptırdım. Sabah kendimi kurt avlayıp demirciye para biriktirirken buldum.')}</p>
    <strong>${t('Watch my first playtest','İlk oynanışı izle')} ↗</strong></div></a>`;
}

export function kozPage(L,{layout,link}) {
  const {t,htmlLang:lang}=L;
  const title=t('KÖZ | An overnight MMORPG experiment by Cahit Karahan','KÖZ | Ben uyurken yapay zekâ bir MMORPG yaptı · Cahit Karahan');
  const description=t('Watch my first morning in KÖZ, an AI-built MMORPG prototype. Jump to a broken wall, the night market or my first +1 at the blacksmith. Video in Turkish.','KÖZ’ün ilk sabahını benimle gez. Yapay zekâya bir gecede yaptırdığım MMORPG prototipinde duvar hatasından demircideki ilk +1’e uzanan sekiz dakika.');
  const cuts=[
    [168,t('The wall that made my day','Hata buldum diye sevindim'),t('Good. There’s still some work left for me.','Oh be, bize de biraz iş kalsın.'),'16VI1vFQIiY','7722555588411952402','DhTL2Q5Bv_3'],
    [180,t('“Whoa.”','“Oha.”'),t('I change a graphics setting and lose my train of thought.','Grafik ayarını değiştirince ne diyeceğimi unutuyorum.'),'Dt9qxgwzt5Q','7722554670924729608','DhTLqtghsSu'],
    [394,t('There goes 720 gold','Gitti 720 altın'),t('A stop at the night market before I try my luck at the forge.','Demircide şansımı denemeden önce gece pazarına uğruyorum.'),'mqka7n8QL0w','7722555139445230866','DhTL2Sxhs_2']
  ];
  const time=s=>new Date(s*1000).toISOString().slice(14,19);
  const jump=(s,name)=>`<a class="skipto" href="${video}?t=${s}"><time datetime="PT${s}S">${time(s)}</time> ${name}</a>`;
  const body=`<article class="wrap reel">
    <div class="first-take"><div>
      <span class="kicker">MMORPG · ${t('Prototype','Prototip')} · 23.12.2026</span>
      <h1>KÖZ</h1>
      <p>${t('My older brother and I were talking about Metin2 and Knight Online when he asked, “Why don’t you make one?”','Abimle Metin2 ve Knight Online’dan konuşuyorduk. “Sen niye böyle bir şey yapmıyorsun?” dedi.')}</p>
      <p>${t('Before bed I asked AI to research what people loved about those games and build one. Next morning I hit record to show a friend what happened.','Yatmadan önce yapay zekâdan insanların bu oyunlarda neyi sevdiğini araştırıp bir oyun yapmasını istedim. Sabah bir arkadaşıma göstermek için kayda girdim.')}</p>
      <div class="links">${link(video,t('Watch on YouTube','YouTube’da izle'),'btn pri')}${link(fullTik,'TikTok')}</div>
    </div><figure><a href="${video}">${image(t('Play the first KÖZ session on YouTube','KÖZ’ün ilk oynanışını YouTube’da aç'))}</a>
    <figcaption>08:16 · ${t('Turkish audio and captions. No public build yet.','Türkçe ses ve altyazı. Oyun henüz erişime açık değil.')}</figcaption></figure></div>
    <h2>${t('Three moments from the first run','İlk sabahın üç anı')}</h2>
    <p>${t('Choose a time to start there in the full video, or pick a short clip.','Dakikaya dokunursan tam video o andan başlar. Kısa kesitler de hemen yanında.')}</p>
    ${cuts.map(([s,name,note,yt,tt,ig])=>`<section class="cut"><div><h3>${jump(s,name)}</h3><p>${note}</p></div>
    <div class="takes">${[['Shorts','https://youtube.com/shorts/'+yt],['Reels',SITE.instagram+'reel/'+ig+'/'],['TikTok',tik+tt]].map(([network,url])=>`<a href="${url}" aria-label="${network} · ${name}">${network} ↗</a>`).join('')}</div></section>`).join('')}
    <div class="ending"><div><h2>${t('Somewhere along the way I stopped testing.','Bir yerde test etmeyi bıraktım.')}</h2>
    <p>${t('I was supposed to be looking for bugs. All I wanted to know was whether the blacksmith would give me that +1.','Güya hatalara bakacaktım. Aklımda tek soru kaldı. Demirci o +1’i basacak mı?')}</p>
    <div class="takes">${jump(201,t('First hunt','İlk av'))}${jump(297,t('Kor Taşı','Kor Taşı'))}${jump(448,t('The blacksmith','Demirci'))}</div></div>
    <div><h2>${t('Want to play today?','Şimdi oynamak ister misin?')}</h2><p>${t('My other game, Sancak, is a historical RPG you can play in your browser.','Diğer oyunum Sancak, tarayıcıda oynayabileceğin tarihî bir rol yapma oyunu.')}</p>
    ${link(routes.sancak[lang],t('Explore Sancak (18+)','Sancak’ı keşfet (18+)'))}</div></div>
    <div class="takes follow">${t('More from Cahit','Cahit’i takip et')} ${['YouTube','Instagram','TikTok'].map(n=>`<a rel="me" href="${SITE[n.toLowerCase()]}">${n} ↗</a>`).join('')}</div>
  </article>`;
  return layout(L,'koz',title,description,body,{
    '@type':'VideoObject',name:'Ben Uyurken Yapay Zekâ Bir MMORPG Yaptı | KÖZ',description,thumbnailUrl:SITE.origin+cover,
    url:video,sameAs:fullTik,embedUrl:'https://www.youtube.com/embed/7dzJgiPcKS0',uploadDate:'2026-12-23',
    duration:'PT8M16S',inLanguage:'tr',creator:{'@id':SITE.origin+'/#person'}
  });
}
