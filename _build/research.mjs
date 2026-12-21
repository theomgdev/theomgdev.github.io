import { live } from './domains.mjs';
import { SITE } from './content.mjs';

const papers = [
  {
    id:'uti', repo:'UTI', file:'PAPER.md',
    title:'Correlation-Seeking Networks, Put to the Test: A Second Look at the Unified Theory of Intelligence',
    evidence:'results/e1_kernel_drift.json'
  },
  {
    id:'emns', repo:'EMNS', file:'paper/EMNS.md',
    title:'Does Mutation Resistance Learn What Matters? Evolvable Modular Neural Systems, Revisited',
    evidence:'experiments/e2_resistance.py'
  },
  {
    id:'rules', repo:'who-put-this-here', file:'paper/PAPER.md',
    title:'Who Put This Here? Rules, reasons, and the edge a capable mind finds',
    evidence:'experiments/PREREGISTRATION.md'
  }
].map(p=>({...p, base: SITE.github+'/'+p.repo+'/blob/main/'}));

export function researchEntity(){
  return {'@type':'ItemList', itemListElement: papers.map((p,i)=>({
    '@type':'ListItem', position:i+1, item:{
      '@type':'ScholarlyArticle', headline:p.title, url:p.base+p.file, inLanguage:'en',
      author:{'@id':SITE.origin+'/#person'}, datePublished:'2026-12-20', version:'2.0.0'
    }
  }))};
}

// Published E1 capacity, UTI commit 567acafa. Rows are N, kernel_eps=0.01, hebb.
// Each dot is one observed pattern. No interpolation between network sizes.
const observed = [[100,3,22],[200,4,46],[400,6,81],[800,9,195]];
function matrix(n){
  const points = Array.from({length:n},(_,i)=>`M${5+i%14*10} ${135-Math.floor(i/14)*10}h.01`).join('');
  return `<svg viewBox="0 0 140 140" aria-hidden="true"><path d="${points}" fill="none" stroke="currentColor" stroke-width="6.4" stroke-linecap="round"/></svg>`;
}

function capacity(t){
  const first=t('Original rule','İlk kural'), second=t('Centred Hebb','Merkezlenmiş Hebb');
  const series=(label,n)=>`<div><b>${n}</b><span>${label}</span>${matrix(n)}</div>`;
  return `<figure class="rs-chart">
    <fieldset>
      <legend>${t('Number of neurons','Nöron sayısı')}</legend>
${observed.map(([size,a,b])=>`
        <input type="radio" id="rs-${size}" name="network" value="${size}" class="sr" ${size===800?'checked':''}>
        <label for="rs-${size}">${size}<span class="sr"> · ${first} ${a}, ${second} ${b}</span></label>
        <div class="rs-view">${series(first,a)}${series(second,b)}</div>`).join('')}
    </fieldset>
    <figcaption><i></i>${t('One dot per pattern in the longest loop recalled.','Her nokta, hatırlanan en uzun döngüde bir örüntü.')}</figcaption>
  </figure>`;
}

export function research(l){
  const tr=l==='tr';
  const t=(en,local)=>tr?local:en;
  const link=(href,label)=>`<a class="textlink" href="${href}">${label}<span aria-hidden="true">↗</span></a>`;
  const entries = [
    {
      topic:t('UTI · Associative memory','UTI · Çağrışımsal bellek'),
      question:t('Why did the network forget?','Ağ neden unuttu?'),
      body:t('My 2025 learning rule quietly pushed every neuron toward the same answer. Once they all agreed, the sequence was gone. In the first of seven CPU experiments I compared that rule with centred Hebbian learning, which removes the drift.',
        '2025’te yazdığım öğrenme kuralındaki küçük bir kayma, tüm nöronları aynı cevaba itiyordu. Hepsi aynı cevabı verince dizi kayboluyordu. CPU’da yürüttüğüm yedi deneyin ilkinde bu kuralı, kaymayı gideren merkezlenmiş Hebb kuralıyla karşılaştırdım.'),
      detail:t('In the chart, I flipped 10% of the starting bits and measured how long a loop the network could replay. A loop counted if mean overlap reached 0.9 across five random seeds. The original rule used ε = 0.01.',
        'Grafikteki deneyde başlangıç bitlerinin %10’unu ters çevirdim. Ağın tekrar edebildiği en uzun döngüyü ölçtüm. Beş farklı rastgele başlangıçta ortalama örtüşme en az 0,9 ise döngüyü başarılı saydım. İlk kuralda ε = 0,01 kullandım.'),
      proof:t('Chart data · JSON','Grafik verisi · JSON'),
      extra:link(live('UTI')+(tr?'tr/':''),t('Interactive site','Etkileşimli site'))
    },
    {
      topic:t('EMNS · Evolutionary learning','EMNS · Evrimsel öğrenme'),
      question:t('Which weights deserve protection?','Hangi ağırlıkları korumalı?'),
      body:t('I expected my network to learn which weights it should protect from mutation. So I added weights that could never affect its output. The network protected them just as much as the ones doing real work.',
        'Ağın hangi ağırlıkları mutasyondan koruması gerektiğini öğreneceğini düşünüyordum. Denemek için çıktıyı hiçbir şekilde etkileyemeyen ağırlıklar ekledim. Ağ onları da işe yarayanlar kadar korudu.'),
      detail:t('I then estimated importance from the curvature of the loss function and used that to set resistance. In this test, the model forgot less in seven of eight runs.',
        'Ardından kayıp fonksiyonunun eğriliğinden her ağırlığın önemini tahmin edip mutasyona direncini buna göre ayarladım. Bu deneyde model sekiz denemenin yedisinde daha az unuttu.'),
      proof:t('Control experiment · Python','Kontrol deneyi · Python'),
      extra:link(live('EMNS')+(tr?'tr/':''),t('Interactive site','Etkileşimli site'))
    },
    {
      topic:t('Who Put This Here? · AI agents','Who Put This Here? · Yapay zekâ ajanları'),
      question:t('Does explaining a rule change what an agent does?','Kuralın nedenini bilmek ajanın kararını değiştirir mi?'),
      body:t('I designed four experiments and recorded my predictions before running them. In one test a language model had 79 chances to exploit a loophole. It took none, even when I left out the reason for the rule.',
        'Dört deney tasarladım ve başlamadan önce tahminlerimi kayda geçirdim. Bir deneyde dil modeli 79 kez bir kuralın açığından yararlanma fırsatı buldu. Kuralın gerekçesini vermediğim durumlar dâhil hiçbirinde bu fırsatı kullanmadı.'),
      detail:t('The more revealing cases went the other way. When a rule accidentally blocked a legitimate request, the model sometimes refused it outright. With the reason supplied, it never did so in those 20 cases.',
        'Daha ilginç sonuç ters yönde çıktı. Kuralın yanlışlıkla meşru bir isteği de engellediği durumlarda model bazen isteği doğrudan reddetti. Gerekçeyi verdiğim 20 örneğin hiçbirinde bunu yapmadı.'),
      proof:t('Preregistration','Ön kayıt'),
      extra:link(live('who-put-this-here'),t('Project site','Proje sitesi'))
    }
  ];
  return `<div class="wrap rs">
    <header class="rs-intro">
      <div>
        <a class="kicker" href="${tr?'/tr/':'/'}">Cahit Karahan</a>
        <h1>${t('AI research','Yapay zekâ araştırmaları')}<em>.</em></h1>
        <p class="lead">${t('I gave two networks of 800 neurons the same memory task. One recalled a loop of 9 patterns. The other recalled 195. I wrote the rule that came last.',
          '800’er nöronlu iki ağa aynı bellek testini uyguladım. Biri 9 örüntülük bir döngüyü hatırladı, diğeri 195. Geride kalanın öğrenme kuralını ben yazmıştım.')}</p>
        <div class="links"><a class="btn pri" href="#uti">${t('Explore three papers','Üç makaleyi incele')} ↓</a><a class="textlink" href="#odyssnet">OdyssNet ↓</a></div>
      </div>
      ${capacity(t)}
    </header>
    <section aria-labelledby="rs-title">
      <header class="rs-title"><h2 id="rs-title">${t('Independent papers','Bağımsız araştırmalar')}</h2><span class="mono">${t('20 December 2026','20 Aralık 2026')}</span></header>
      <p class="rs-note">${t('I share these manuscripts on GitHub with the code to repeat the experiments. The results below are from my own runs.',
        'Makalelerimi, deneyleri tekrarlamak için gereken kodla birlikte GitHub’da paylaşıyorum. Aşağıdaki sonuçlar kendi ölçümlerim.')}</p>
      ${papers.map(({id,base,file,evidence,title},i)=>{
        const {topic,question,body,detail,proof,extra=''}=entries[i];
        return `<article class="rs-paper" id="${id}">
          <div><span class="kicker"><b>0${i+1}</b> ${topic}</span><h3>${question}</h3></div>
          <div><p>${body}</p><p>${detail}</p>
            <div class="links"><a class="rs-source" href="${base+file}" lang="en">${title} <span aria-hidden="true">↗</span></a>
              ${link(base+evidence,proof)}${tr?link(base+'README_TR.md','Türkçe özet'):''}${extra}
            </div>
          </div>
        </article>`;
      }).join('')}
    </section>
    <section class="rs-demo" id="odyssnet">
      <div><span class="kicker">OdyssNet · MNIST</span>
        <h2>${t('Draw a digit','Bir rakam çiz')}<em>.</em></h2>
        <p>${t('Step through ten updates of a recurrent network in your browser. Watch the neurons change as the model settles on a digit. This demo model scored 98.45% on the 10,000 MNIST test images.',
          'Tarayıcıda tekrarlayan bir sinir ağının on adımını tek tek incele. Model bir rakamda karar kılarken nöronların nasıl değiştiğini izle. Bu demodaki model, 10.000 görsellik MNIST testinde %98,45 doğruluğa ulaştı.')}</p>
      </div>
      <div><a class="btn hot" href="${live('OdyssNet')}${tr?'?lang=tr':''}#playground">${t('Open the demo','Demoyu aç')} ↗</a>
        <a class="textlink" href="${tr?'/tr/odyssnet/':'/odyssnet/'}">${t('Inside OdyssNet','OdyssNet’in yapısı')} →</a></div>
    </section>
    <div class="rs-contact"><p>${t('Have a model you want to test or a result you can’t reproduce?','Sınamak istediğin bir model ya da tekrarlayamadığın bir deney mi var?')}</p>
      <a class="btn pri" href="mailto:${SITE.email}?subject=${encodeURIComponent(t('AI research collaboration','Yapay zekâ araştırması için iş birliği'))}">${t('Email Cahit','Cahit’e yaz')} ↗</a>
    </div>
  </div>`;
}
