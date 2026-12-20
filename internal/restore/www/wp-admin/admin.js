'use strict';
// Copy buttons are delegated: the markup only carries a selector.
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const el = document.querySelector(b.dataset.copy);
  if (!el) return;
  const text = el.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const r = document.createRange();
    r.selectNodeContents(el);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
  }
  const was = b.textContent;
  b.textContent = '已複製';
  setTimeout(() => (b.textContent = was), 1400);
});
