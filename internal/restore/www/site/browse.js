'use strict';
const input = document.getElementById('path'),
  frame = document.getElementById('frame');
const here = (extra = {}) => parent.postMessage({ type: 'browse', ...extra }, location.origin);
function normalize(raw) {
  let p = (raw || '').trim();
  if (!p) return '/';
  if (/^https?:\/\//i.test(p)) {
    try {
      const u = new URL(p);
      p = u.pathname + u.search + u.hash;
    } catch {}
  } else if (
    p === location.host ||
    p.startsWith(location.host + '/') ||
    /^(localhost|127\.0\.0\.1|\d{1,3}(?:\.\d{1,3}){3})(:\d+)?(\/|$)/i.test(p)
  ) {
    p = p.replace(/^[^/]+/, '') || '/';
  }
  if (!p.startsWith('/')) p = '/' + p;
  return p;
}
function go(path) {
  const target = normalize(path);
  input.value = target;
  frame.src = target;
}
function syncSize() {
  if (!frame.clientWidth) return;
  try {
    frame.contentDocument.body.dataset.size = frame.clientWidth < 600 ? 'mobile' : 'wide';
  } catch {}
}
document.getElementById('go').addEventListener('submit', (e) => {
  e.preventDefault();
  go(input.value.trim() || '/');
});
document.addEventListener('click', (e) => {
  const bookmark = e.target.closest('button[data-go]');
  if (bookmark) {
    go(bookmark.dataset.go);
    return;
  }
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'back') {
    try {
      frame.contentWindow.history.back();
    } catch {}
  } else if (act === 'reload') frame.contentWindow.location.reload();
});
frame.addEventListener('load', () => {
  try {
    const p = frame.contentWindow.location;
    if (p.origin === location.origin && p.pathname !== 'blank') input.value = p.pathname + p.search;
    if (p.origin === location.origin) parent.postMessage({ type: 'frame-path', path: p.pathname }, location.origin);
  } catch {}
  syncSize();
  parent.postMessage({ type: 'site-ready' }, location.origin);
});
addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data) return;
  const d = e.data;
  if (d.type === 'article') go(d.slug === 'home' ? '/' : '/post/' + encodeURIComponent(d.slug) + '/');
  if (d.type === 'go' && d.path) go(d.path);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') here({ back: true });
});
addEventListener('resize', syncSize);
here({ ready: true });
