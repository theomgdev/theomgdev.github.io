import { routes, life, extended } from './projects.mjs';

// A fixed gradient field keeps all three teaching examples comparable.
function noise(x,y) {
  const a=Math.floor(x), b=Math.floor(y);
  const gradient=(i,j)=>{
    const angle=((i*53+j*97+i*j*137+19)%360)*Math.PI/180;
    return (x-i)*Math.cos(angle)+(y-j)*Math.sin(angle);
  };
  const mix=(u,v,s)=>u+(v-u)*s*s*s*(s*(s*6-15)+10);
  return mix(mix(gradient(a,b),gradient(a+1,b),x-a),
    mix(gradient(a,b+1),gradient(a+1,b+1),x-a),y-b);
}

function lesson(t) {
  const points=Array.from({length:54*36},(_,i)=>{
    const x=i%54,y=Math.floor(i/54);
    return {x,y,value:noise(x/8+.13,y/8+.12)};
  });
  const examples=[[.04,t('Thin','İnce')],[.11,t('Medium','Orta')],[.22,t('Thick','Kalın')]];
  return `<figure class="walls" id="walls">
    <fieldset><legend>${t('Wall thickness','Duvar kalınlığı')}</legend>
    ${examples.map(([width,name],i)=>{
      const cells=points.filter(p=>p.value>-.017 && p.value<-.017+width);
      const count=t(cells.length+' wall cells',cells.length+' duvar hücresi');
      return `<input type="radio" name="width" id="width-${i}" ${i===1?'checked':''}>
        <label for="width-${i}">${name}<span class="wall-count"> · ${count}</span></label>
        <div class="wall-view"><svg viewBox="0 0 540 360" role="img" aria-label="${name} · ${count}">
        <path fill="#ff622e" d="${cells.map(({x,y})=>'M'+x*10+' '+y*10+'h9v9h-9Z').join('')}"/></svg>
        <small>54 × 36 <b>${count}</b></small></div>`;
    }).join('')}</fieldset>
    <figcaption>${t('Try a wider band. The pattern stays put as more cells become walls.','Kalınlığı artır. Desen aynı kalırken daha fazla hücre duvara dönüşüyor.')}</figcaption>
  </figure>`;
}

export function teamPage(L,{layout,link,mail}){
  const {t,htmlLang:lang}=L;
  const title=t('How I work with teams','Ekiple nasıl çalışıyorum?');
  const description=t('I’m Cahit Karahan. I led an Android project, taught programming to about 20 students and contributed to two open-source simulations.','Ben Cahit Karahan. Bir Android projesinde stajyer ekibine liderlik ettim, yaklaşık 20 öğrenciye programlama öğrettim ve iki açık kaynak simülasyona katkıda bulundum.');
  const body=`<div class="wrap team-page">
    <header class="team-intro"><div>
      <a href="${L.path}" class="kicker">Cahit Karahan</a>
      <h1>${title}</h1>
      <p class="lead">${t('I taught myself to code at 12. Later I found myself in front of about 20 students, trying to explain what I’d learned. Here’s how I’d teach an idea from one of my open-source contributions.','12 yaşımda kendi kendime kod yazmayı öğrendim. Yıllar sonra yaklaşık 20 öğrencinin karşısında öğrendiklerimi anlatıyordum. Bugün açık kaynağa yaptığım bir katkıyı derste nasıl anlatırdım?')}</p>
      <div class="links">${link('#teaching',t('Try the lesson','Örneği incele'))}${link('#lead',t('How we shipped','Ekiple teslim süreci'))}</div>
    </div>${lesson(t)}</header>
    <section class="section split" id="teaching">
      <div><span class="kicker">${t('Mentoring · A worked example','Mentorluk · Uygulamalı örnek')}</span><h2>${t('How do you turn hills into walls?','Tepeler nasıl duvara dönüşür?')}</h2></div>
      <div>
        <p>${t('I volunteered to teach C and C++ after class. Our sessions grew to include C#, Unity and Blender. Here’s a small lesson you can try without installing anything.','Derslerden sonra gönüllü olarak C ve C++ öğrettim. Ardından C#, Unity ve Blender’a geçtik. Buradaki örneği hiçbir şey kurmadan deneyebilirsin.')}</p>
        <p>${t('Imagine a landscape cut into squares. Give each square a height. Pick a narrow range of heights and paint just those squares orange. You’ve drawn a contour around the hills. Now widen the range. Which gaps close first?','Karelere bölünmüş bir arazi düşün. Her karenin bir yüksekliği var. Dar bir yükseklik aralığı seç ve sadece o aralıktaki kareleri turuncuya boya. Tepelerin çevresini çizdin bile. Şimdi aralığı genişlet. Hangi boşluklar önce kapanıyor?')}</p>
        <pre><code>wall = height &gt; low &amp;&amp; height &lt; low + width</code></pre>
        <p>${t('The grid above is a teaching example I made for this page. My original LifeEngine code uses Perlin noise to give nearby squares similar heights. I also adjusted the walls for different cell sizes and screen shapes.','Yukarıdaki örneği bu sayfa için hazırladım. LifeEngine’e yazdığım kod, komşu karelere birbirine yakın yükseklikler vermek için Perlin gürültüsü kullanıyor. Duvarları farklı hücre boyutlarına ve ekran oranlarına da uyarladım.')}</p>
        <div class="links">${link('#walls',t('Change thickness','Kalınlığı değiştir'))}${link(life,t('Merged code · #77','Kabul edilen kod · #77'))}</div>
      </div>
    </section>
    <section class="section split" id="lead"><div><span class="kicker">JeoIT · Kentin Hikayeleri</span>
      <h2>${t('One question for the whole team','Ekibin ortak sorusu')}</h2></div>
      <div><p>${t('I led the intern team building an Android city guide. I wrote 20 user scenarios. One of them gives us a concrete way to decide when the feature is ready.','Android kent rehberini geliştiren stajyer ekibine liderlik ettim. 20 kullanım senaryosu yazdım. İçlerinden biri, özelliğin ne zaman hazır sayılacağına karar vermek için iyi bir örnek.')}</p>
      <blockquote>${t('A visitor opens a story, walks into a passage and loses signal. Can they still read it?','Bir ziyaretçi hikâyeyi açıp bir geçide giriyor. Telefon artık çekmiyor. Hikâyeyi hâlâ okuyabiliyor mu?')}</blockquote>
      <p>${t('We connected the map to the content system. I moved data access out of the map screen and added local storage. We delivered an Android build that could reopen saved stories offline. You can try the same test in the project walkthrough.','Haritayı birlikte içerik yönetim sistemine bağladık. Ben veri erişimini harita ekranından ayırıp hikâyeleri telefona kaydeden kodu yazdım. Ekipçe teslim ettiğimiz Android sürümünde kayıtlı hikâyeler çevrimdışı açılıyordu. Aynı testi proje sayfasında deneyebilirsin.')}</p>
      ${link(routes.city[lang]+'#log',t('Read our build log and test the guide','Günlüğü oku ve rehberi dene'))}</div></section>
    <section class="section split"><div><span class="kicker">${t('Collaboration','İş birliği')}</span><h2>${t('Joining someone else’s project','Başka bir ekibin projesine katılmak')}</h2></div>
      <div><article class="offer"><h3>LifeEngine Extended</h3><p>${t('The project already had an editor for world events. I added multiplication and division to its existing controls and accounted for a zero divisor. The maintainer merged the change.','Projede dünya olayları için bir düzenleyici vardı. Mevcut kontrollere çarpma ve bölme işlemleri ekledim, sıfıra bölme durumunu ele aldım. Projeyi yürüten geliştirici katkımı kabul etti.')}</p>
      ${link(extended,t('Read the exchange · #33','Katkıyı incele · #33'))}</article>
      <article class="offer"><h3>Kaybolmuşlar</h3><p>${t('Friends and I co-founded a magazine for emerging writers. We automated the selection of headlines and featured stories. The problem we shared was how a new writer could find a first reader.','Arkadaşlarımla amatör yazarlara okur bulmak için bir dergi kurduk. Manşete ve öne çıkanlara hangi yazıların gireceğini birlikte otomatikleştirdik. Ortak derdimiz, yeni bir yazarın ilk okuruna ulaşmasıydı.')}</p>
      ${link(routes.journey[lang]+'#publishing',t('Our publishing story','Derginin hikâyesi'))}</article></div></section>
    <section class="section split"><h2>${t('What would we do first?','Birlikte nereden başlarız?')}</h2>
    <div><p>${t('Show me one thing a user can’t finish. We can reproduce it together, agree on a test and pair on the fix with the developer who will maintain it. I can also take on the implementation independently and walk your team through the release.','Kullanıcının tamamlayamadığı bir işlemi göster. Sorunu birlikte tekrarlayıp nasıl sınayacağımıza karar verelim. Düzeltmeyi kodu sürdürecek geliştiriciyle beraber yapabiliriz. Uygulamayı bağımsız üstlenip yayın adımlarını ekibinle birlikte de gözden geçirebilirim.')}</p>
    <div class="ctas">${link(mail(t('Working with our team','Ekibimizle çalışma')),t('Tell me about your team','Ekibini anlat'),'btn hot')}${link(routes.cv[lang],L.nav.cv)}</div></div></section></div>`;
  return layout(L,'teams',title+' | Cahit Karahan',description,body);
}
