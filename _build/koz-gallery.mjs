const frames=[
  ['gece-koy',1600,900,'Village lights','Köy ışıkları','A line of flags catches the firelight as the square turns blue.','Meydan maviye dönerken ateşin ışığı bayrakların ucunda kalıyor.'],
  ['gece-tepegoz',1720,720,'Tepegöz','Tepegöz','A club, a snowy pass and my unfortunate decision to come here at level 10.','Karlı bir geçit, koca bir gürz ve benim buraya 10. seviyede gelme kararım.'],
  ['balik-gol-ninesi',1280,720,'By the lake','Göl kıyısında','A short walk down the pier, a fishing rod and a moment to breathe.','İskelenin ucuna kadar yürü, oltanı at. Burası biraz soluklanmak için.'],
  ['gece-evren',1720,720,'Evren','Evren','The wings stretch nearly the full width of the screen.','Kanatlarını açtığında neredeyse ekranın iki ucuna değiyor.'],
  ['diyar-kizilyar',1720,720,'Kızılyar','Kızılyar','A natural arch frames the path between the red cliffs.','Kızıl kayaların arasından geçen yolun üstünde doğal bir kemer var.'],
  ['aksam-firtina',960,540,'The storm','Fırtına','From the hillside, the roofs of the settlement disappear into the rain.','Yamaçtan bakınca köyün çatıları yağmurun içinde kayboluyor.'],
  ['kule-2-alacakaranlik',1720,720,'The tower','Kule','On the second floor, light finds its way through the cracks underfoot.','İkinci katta ışık, ayaklarının altındaki çatlaklardan sızıyor.'],
  ['han-uykusu-uyanis',1600,900,'The Khan wakes','Han uyanıyor','Deep below the mounds, the torchlight gives way to gold.','Kurganların altında meşalelerin ışığı yerini altın rengine bırakıyor.']
];
export function galleryKoz({t}) {
  return `<section id="gallery" class="koz-gallery" aria-labelledby="scene-heading">
    <span class="kicker">${t('Development journal','Geliştirme günlüğü')} · 01 — 08</span>
    <h2 id="scene-heading">${t('Eight frames from KÖZ','Sekiz karede KÖZ')}</h2>
    <p>${t('From a village at dusk to the halls under the mounds. These are development screenshots. Some scenes may differ in the public beta.','Akşamüstü köy meydanından kurganların altındaki salonlara. Bu kareleri geliştirme sırasında aldım. Açık betada bazı sahneler farklı görünebilir.')}</p>
    <ol>${frames.map(([name,w,h,en,tr,eng,tur],i)=>`<li>
      <a href="/assets/img/koz/${name}.jpg" aria-label="${t('Enlarge','Büyüt')} · ${t(en,tr)}"><img src="/assets/img/koz/${name}.jpg" width="${w}" height="${h}" alt="${t(eng,tur)}" loading="lazy" decoding="async">
      <span><b>0${i+1}</b> ${t(en,tr)} ↗</span></a></li>`).join('')}</ol>
    <dialog aria-labelledby="frame-title"><div><strong id="frame-title"></strong><button type="button" autofocus aria-label="${t('Close','Kapat')}">×</button></div>
      <img alt=""><p aria-live="polite"></p>
      <div><button type="button" data-step="-1">← ${t('Previous','Önceki')}</button><output></output><button type="button" data-step="1">${t('Next','Sonraki')} →</button></div>
    </dialog>
  </section>`;
}
