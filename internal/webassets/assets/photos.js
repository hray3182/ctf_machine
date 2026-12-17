(() => {
  'use strict';
  const modal = document.getElementById('lightbox');
  if (!modal) return;
  const photos = Array.from(document.querySelectorAll('[data-photo]'));
  const zoom = modal.querySelector('img');
  let current = 0;
  function display(i) {
    current = (i + photos.length) % photos.length;
    const button = photos[current];
    const image = button.querySelector('img');
    zoom.src = image.src;
    zoom.alt = image.alt;
    modal.querySelector('time').textContent = button.dataset.time;
    modal.querySelector('figcaption span').textContent = (current + 1) + ' / ' + photos.length;
    const link = modal.querySelector('.see-message');
    if (link) link.href = '/internal#m-' + button.dataset.index;
  }
  photos.forEach((btn,i) => btn.addEventListener('click', () => { display(i); modal.showModal(); }));
  modal.querySelector('.lightbox-prev').addEventListener('click', () => display(current - 1));
  modal.querySelector('.lightbox-next').addEventListener('click', () => display(current + 1));
  modal.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') display(current - 1);
    if (e.key === 'ArrowRight') display(current + 1);
  });
  let start;
  modal.addEventListener('touchstart', e => { start = e.touches.length === 1 && e.touches[0]; }, {passive:true});
  modal.addEventListener('touchend', e => {
    if (!start) return;
    const x = start.clientX - e.changedTouches[0].clientX;
    const y = start.clientY - e.changedTouches[0].clientY;
    if (Math.abs(x) > 55 && Math.abs(y) < Math.abs(x) / 2) display(current + (x > 0 ? 1 : -1));
    start = null;
  });
  if (document.documentElement.dataset.page === 'uploads' && document.documentElement.dataset.archive === 'true') {
    const link = document.createElement('a');
    link.textContent = '查看當時的私訊';
    link.className = 'see-message';
    modal.querySelector('figcaption time').after(link);
  }
})();
