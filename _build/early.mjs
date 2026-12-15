// Public-facing descriptions only. Dates refer to documented work, not employment.
import { SITE } from './content.mjs';

export const altigen = 'https://apprecs.com/android/com.ckgames.wordcannonTR/alt%C4%B1gen-%3A-kelime-patlatmaca';
export const websup = 'https://www.slunecnice.cz/android/sw/websup-trends-where-is-everyone-news-trends/';
export const keyFix = SITE.github+'/The_Key/commit/b83e6df679836d91b067c00f97a16b76b11a8736';

function entry(group, name, year, en, tr, page, fragment, url, source) {
  return {group,name,year,d:{en,tr},page,fragment,url,source};
}
export const earlierWork = [
  entry('apps','Kentin Hikayeleri','2019',
    'I led the intern team on a city guide built with Angular and Leaflet. The Android build could open saved stories after the connection dropped.',
    'Angular ve Leaflet ile geliştirdiğimiz kent rehberinde stajyer ekibine liderlik ettim. Android sürümü, bağlantı kesilince kayıtlı hikâyeleri açabiliyordu.',
    'city'),
  entry('play','Altıgen · Kelime Patlatmaca','2019',
    'I combined a bubble shooter with a Turkish word game. I used flood fill for connected groups, SQLite for a local dictionary of 109,000 words and Firebase for the online scoreboard.',
    'Balon patlatma mekaniğini Türkçe kelime oyunuyla birleştirdim. Bağlantılı grupları flood fill algoritmasıyla buldum. 109 bin kelimelik sözlük için SQLite, çevrimiçi skor tablosu için Firebase kullandım.',
    'journey','altigen',altigen,'AppRecs'),
  entry('apps','WebsUp Trends','2019',
    'An Android app that ranked popular links by clicks and opened a preview before sending the reader to the source. I shipped Turkish and English versions.',
    'Gündemdeki bağlantıları tıklanma sayılarına göre sıralayan, kaynağa gitmeden önce içeriğin özetini gösteren bir Android uygulaması. Türkçe ve İngilizce yayımladım.',
    'journey','websup',websup,'Slunečnice'),
  entry('apps','Birleşim TMGD',null,
    'A freelance corporate website with a custom PHP and MySQL admin panel so the client could edit content after handover.',
    'Freelance geliştirdiğim kurumsal site. Müşterinin teslimden sonra içeriği kendi başına güncelleyebilmesi için PHP ve MySQL ile bir yönetim paneli yazdım.',
    'journey','freelance',SITE.linkedin,'LinkedIn'),
  entry('apps','HD İnşaat Grup',null,
    'I built a responsive company website and its content management tools with JavaScript, PHP and MySQL.',
    'Mobil uyumlu kurumsal siteyi ve içerik yönetim araçlarını JavaScript, PHP ve MySQL ile geliştirdim.',
    'journey','freelance',SITE.linkedin,'LinkedIn'),
  entry('ai','Kaybolmuşlar','2020',
    'I worked with friends on an online magazine for emerging writers. We automated editorial tasks including headline selection and featured stories.',
    'Arkadaşlarımla amatör yazarlara yer veren bir internet dergisi kurduk. Başlıkların ve öne çıkan yazıların seçimi dahil editoryal işleri otomatikleştirdik.',
    'journey','publishing',SITE.linkedin,'LinkedIn'),
  entry('ai','Gofth','2022',
    'I extended the magazine idea to a multilingual discovery platform. I worked on content recommendations, language-specific author statistics and scheduled payouts.',
    'Dergi fikrini çok dilli bir içerik keşif platformuna taşıdım. İçerik önerileri, dile göre yazar istatistikleri ve zamanlanmış ödeme işlemleri üzerinde çalıştım.',
    'journey','publishing',SITE.linkedin,'LinkedIn'),
  entry('apps','Engelsiz Platform','2015',
    'I helped develop an accessibility platform for children with hearing loss in Konya.',
    'Konya’da işitme engelli çocuklar için geliştirilen erişilebilirlik platformuna katkıda bulundum.',
    'journey','origins'),
  entry('apps','GUTS Tickets','2017',
    'I wrote mobile and web software to automate campaign administration during the GUTS Tickets token offering.',
    'GUTS Tickets’ın token satışı sırasında kampanya yönetimini otomatikleştirmek için mobil ve web tabanlı yazılım geliştirdim.',
    'journey','freelance'),
  entry('apps','PariDEX',null,
    'A Polygon project exploring how smart contracts can use external price data. I worked with Solidity and Chainlink oracles.',
    'Harici fiyat verilerini akıllı sözleşmelere taşımak için Solidity ve Chainlink kullandığım bir Polygon projesi.',
    'journey','contracts',SITE.linkedin,'LinkedIn'),
  entry('apps','Metaverse Penguins',null,
    'I explored token-based voting and staking with ERC-721 collectibles and an ERC-20 governance token.',
    'ERC-721 koleksiyon varlıkları ile ERC-20 yönetişim tokenını birlikte kullanarak oylama ve staking mekanizmaları üzerinde çalıştım.',
    'journey','contracts',SITE.linkedin,'LinkedIn'),
  entry('apps','Badass Bunniez',null,
    'I adapted the earlier collectible contracts to work with multiple ERC-20 tokens and account for how long participants held an asset.',
    'Önceki koleksiyon sözleşmelerini farklı ERC-20 tokenlarıyla çalışacak ve varlıkların elde tutulma süresini hesaba katacak şekilde uyarladım.',
    'journey','contracts',SITE.linkedin,'LinkedIn'),
];
