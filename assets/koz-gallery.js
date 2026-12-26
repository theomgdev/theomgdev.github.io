(() => {
  const gallery = document.querySelector('.koz-gallery');
  const dialog = gallery.querySelector('dialog');
  if (!dialog.showModal) return;
  const links = [...gallery.querySelectorAll('li a')];
  let current;
  function show(i) {
    current = (i + links.length) % links.length;
    const link = links[current], image = dialog.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    dialog.querySelector('#frame-title').textContent = link.querySelector('span').textContent.replace(' ↗','');
    dialog.querySelector('p').textContent = image.alt;
    dialog.querySelector('output').textContent = (current + 1) + ' / ' + links.length;
  }
  links.forEach((link,i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.querySelector('[autofocus]').onclick = () => dialog.close();
  for (const b of dialog.querySelectorAll('[data-step]')) b.onclick = () => show(current + Number(b.dataset.step));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r=dialog.getBoundingClientRect();
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
})();
