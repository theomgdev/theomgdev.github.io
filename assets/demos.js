(() => {
  const grid = document.querySelector('.demo-grid');
  const cards = Array.from(grid.children);
  const nav = document.querySelector('.demo-nav');
  const filters = Array.from(nav.querySelectorAll('[data-topic-button]'));
  const language = document.querySelector('.lang a');
  const viewer = document.querySelector('.demo-viewer');
  let visible, current;

  function filter(topic) {
    const url = new URL(location.href);
    if (!filters.some(button => button.dataset.topicButton === topic)) topic = 'all';
    for (const button of filters) {
      button.setAttribute('aria-pressed', button.dataset.topicButton === topic);
    }
    for (const card of cards) {
      card.hidden = topic !== 'all' && topic !== card.dataset.topic;
    }
    visible = cards.filter(card => !card.hidden);
    nav.querySelector('output').textContent = visible.length + ' / ' + cards.length;
    grid.dataset.topic = topic;
    if (topic === 'all') url.searchParams.delete('topic');
    else url.searchParams.set('topic', topic);
    const desk = document.querySelector('#map-desk');
    desk.hidden = topic !== 'all' && topic !== 'tools';
    if (![...visible, desk].some(item => !item.hidden && '#' + item.id === url.hash)) url.hash = '';
    if (url.href !== location.href) history.replaceState(null, '', url);
    language.search = topic === 'all' ? '' : '?topic=' + topic;
    language.hash = url.hash;
  }

  window.addEventListener('hashchange', () => { language.hash = location.hash; });
  for (const button of filters) {
    button.addEventListener('click', () => filter(button.dataset.topicButton));
  }
  filter(new URL(location.href).searchParams.get('topic'));
  nav.hidden = false;

  if (!viewer.showModal) return;
  function show(index) {
    current = (index + visible.length) % visible.length;
    const card = visible[current];
    viewer.querySelector('h2').textContent = card.querySelector('h2').textContent;
    viewer.querySelector('img').src = card.querySelector('img').src;
    viewer.querySelector('a').href = card.querySelector('.screen').href;
  }
  for (const card of cards) {
    const button = card.querySelector('[data-enlarge]');
    button.addEventListener('click', () => {
      show(visible.indexOf(card));
      viewer.showModal();
    });
    button.hidden = false;
  }
  viewer.querySelector('.close-shot').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  for (const step of viewer.querySelectorAll('[data-step]')) {
    step.addEventListener('click', () => show(current + Number(step.dataset.step)));
  }
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
})();
