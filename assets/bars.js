{
  const chart = document.querySelector('[data-bars]');
  const controls = chart.querySelector('.bar-switch');
  const grid = chart.querySelector('.bar-grid');
  const volumes = Array.from(grid.children, el => Number(el.dataset.count));
  const tr = document.documentElement.lang === 'tr';
  controls.hidden = false;
  Array.from(controls.children).forEach((button, mode, buttons) => {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      const bars = volumes.flatMap(n => Array(mode ? n : 1).fill(n));
      grid.replaceChildren(...bars.map(n => {
        const bar = document.createElement('i');
        bar.dataset.count = n;
        return bar;
      }));
      chart.querySelector('strong').textContent = tr ? '6 dakika · '+bars.length+' mum' : '6 minutes · '+bars.length+' bars';
    });
  });
}
