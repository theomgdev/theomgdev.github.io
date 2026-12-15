(() => {
  document.documentElement.classList.remove('no-js');
  const split = document.querySelector('.sk-split input');
  if (split) {
    const update = () => {
      const frame = split.parentElement;
      const pixels = split.valueAsNumber * frame.clientWidth / 100;
      frame.style.setProperty('--sunlit', split.value + '%');
      frame.style.setProperty('--morning', (pixels - 81) / 18);
      frame.style.setProperty('--evening', (frame.clientWidth - pixels - 81) / 18);
    };
    addEventListener('resize', update);
    split.addEventListener('input', update);
    update();
  }


  const tr = document.documentElement.lang === 'tr';
  const menu = document.querySelector('#hamburger');
  const setMenu = open => menu?.setAttribute('aria-expanded', String(open));
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!menu?.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  document.querySelector('.mast')?.addEventListener('focusout', e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
  });
  const clock = document.querySelector('time');
  if(clock) {
    const format = new Intl.DateTimeFormat('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit'});
    const refresh = () => clock.textContent = format.format(new Date());
    refresh();
    setInterval(refresh,15000);
  }
  const art = document.querySelector('#art');
  if (art) {
    const island = document.querySelector('.island');
    island.querySelector('button').addEventListener('click', () => art.showModal());
    art.addEventListener('click', e => { if(e.target === art || e.target.closest('button')) art.close(); });
    if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
      island.addEventListener('pointermove', e => {
        const box = island.getBoundingClientRect();
        island.style.setProperty('--x', ((e.clientX-box.left)/box.width-.5)*12+'px');
        island.style.setProperty('--y', ((e.clientY-box.top)/box.height-.5)*12+'px');
      });
      island.addEventListener('pointerleave',()=>island.removeAttribute('style'));
    }
  }
  document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click', async () => {
    const status = btn.nextElementSibling;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      status.textContent = tr?'Adres kopyalandı':'Email copied';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(btn.previousElementSibling);
      const selection=getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = tr?'Adresi seçtim. Kopyala komutunu kullan.':'Address selected. Use Copy.';
    }
    setTimeout(()=>status.textContent='',3500);
  }));

  // The links still open the original views when JavaScript is unavailable.
  for (const gallery of document.querySelectorAll('[data-gallery]')) {
    const image = gallery.querySelector('img');
    const open = gallery.querySelector('.full-view');
    const views = gallery.querySelectorAll('[data-alt]');
    for (const view of views) view.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      views.forEach(v => v.removeAttribute('aria-current'));
      view.setAttribute('aria-current', 'true');
      open.href = image.src = view.href;
      image.alt = view.dataset.alt;
    });
  }

  const retention = document.querySelector('.retention');
  if (retention) {
    const controls = retention.querySelector('[role="group"]');
    const select = level => {
      for (const button of controls.children) button.setAttribute('aria-pressed', String(button.dataset.level===level));
      for (const plot of retention.querySelectorAll('[data-results]')) plot.hidden=plot.dataset.results!==level;
    };
    for (const button of controls.children) button.addEventListener('click',()=>select(button.dataset.level));
    select('50');
    controls.hidden=false;
  }

  const experiment = document.querySelector('.experiment');
  if (experiment) {
    experiment.hidden = false;
    const form = experiment.querySelector('form');
    const reply = form.querySelector('textarea');
    const status = form.querySelector('output');
    const submit = form.querySelector('[type=submit]');
    const initial = status.textContent;
    let attempt = 1;
    const samples = form.querySelectorAll('[data-sample]');
    function finish(done) {
      submit.disabled = done;
      reply.readOnly = done;
      samples.forEach(btn => btn.disabled = done);
    }
    samples.forEach(btn => btn.addEventListener('click', () => {
      reply.value = btn.dataset.sample;
      reply.focus();
    }));
    form.addEventListener('reset', () => {
      attempt = 1;
      status.textContent = initial;
      finish(false);
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (submit.disabled) return;
      let result;
      try { result = JSON.parse(reply.value); } catch { result = null; }
      const format = typeof result?.total === 'number' && Object.keys(result).length === 1;
      const valid = format && result.total === 96;
      if (valid) {
        status.textContent = attempt === 1
          ? (tr ? 'İlk denemede doğru.' : 'Passed on the first attempt.')
          : (tr ? 'İpucuyla düzeldi. İkinci denemede doğru.' : 'Recovered after a hint. Passed on retry.');
      } else {
        const hint = format
          ? (tr ? 'Vergiyi de toplama ekle.' : 'Add the tax to the subtotal.')
          : (tr ? 'Yalnızca "total" alanı sayı olan bir JSON nesnesi döndür.' : 'Return only a JSON object with one numeric field, "total".');
        status.textContent = attempt === 1
          ? (tr ? 'Deneme 2 / 2. ' : 'Attempt 2 of 2. ') + hint
          : (tr ? 'İki deneme de başarısız. Beklenen yanıt ' : 'Both attempts failed. Expected ') + '{"total":96}';
      }
      finish(valid || attempt === 2);
      attempt++;
    });
  }
  const chapters = [...document.querySelectorAll('.history article')];
  if (chapters.length) {
    const nav = document.querySelector('.history nav');
    const mark = () => {
      const at = chapters.filter(chapter => chapter.getBoundingClientRect().top < innerHeight * .38).at(-1) || chapters[0];
      for (const link of nav.children) {
        if (link.hash === '#' + at.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    mark();
    addEventListener('scroll', mark, {passive:true});
    addEventListener('resize', mark);
  }
  if (chapters.length || document.querySelector('.studio-body, .notes')) {
    const language = document.querySelector('.lang a');
    const sync = () => language.hash = location.hash;
    sync();
    addEventListener('hashchange', sync);
  }

  // The example models first reads and cache misses entirely in memory.
  const lab = document.querySelector('.lab-notes');
  if (lab) {
    lab.hidden = false;
    const signal = lab.querySelector('[data-signal]');
    const state = lab.querySelector('[data-state]');
    const output = lab.querySelector('output');
    const cache = new Map();
    const stops = lab.querySelectorAll('[data-story]');
    let online = true;
    const caption = () => {
      signal.setAttribute('aria-checked', String(online));
      state.textContent = online ? (tr?'Çevrimiçi':'Online') : (tr?'Çevrimdışı':'Offline');
      stops.forEach(btn => btn.classList.toggle('saved',cache.has(btn.textContent)));
      output.textContent = tr ? 'Bir mekân seç.' : 'Choose a place.';
    };
    signal.addEventListener('click', () => {
      online = !online;
      caption();
    });
    stops.forEach(btn => btn.addEventListener('click', () => {
      const name = btn.textContent;
      if (online) cache.set(name, btn.dataset.story);
      caption();
      const status = online ? (tr?'Önbelleğe alındı':'Cached for this demo') : (tr?'Kayıttan açıldı':'Read from cache');
      output.textContent = cache.has(name) ? status + ' · ' + cache.get(name)
        : (tr?'Bu hikâye henüz kayıtlı değil. Bağlantıyı açıp tekrar dene.':'No saved copy. Reconnect and open this story first.');
    }));
    lab.querySelector('[data-clear]').addEventListener('click', () => {
      cache.clear();
      online = true;
      caption();
    });
    caption();
  }
  const filter = document.querySelector('.filter');
  if (!filter) return;
  const buttons=Array.from(filter.querySelectorAll('button'));
  const rows=Array.from(document.querySelectorAll('.record'));
  const input=filter.querySelector('input');
  const normalize = s => s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const params = new URLSearchParams(location.search);
  let active = buttons.some(b=>b.dataset.filter===params.get('filter')) ? params.get('filter') : 'all';
  input.value=params.get('q') || '';
  function apply() {
    const query=normalize(input.value.trim());
    let count=0;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
    rows.forEach(r=>{
      const group=active==='all'||r.dataset.group.split(' ').includes(active);
      r.hidden=!(group&&normalize(r.textContent).includes(query));
      if(!r.hidden) count++;
    });
    filter.querySelector('output').textContent=count+' / '+rows.length;
    document.getElementById('empty').hidden=!!count;
    const search=new URLSearchParams();
    if(active!=='all') search.set('filter',active);
    if(query) search.set('q',input.value.trim());
    history.replaceState(null,'',location.pathname+(search.size?'?'+search:''));
    document.querySelector('.lang a').search=search.toString();
  }
  filter.hidden=false;
  buttons.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;apply();}));
  input.addEventListener('input',apply);
  apply();
})();
