export const $ = (q, root = document) => root.querySelector(q);
export const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
export const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s],
  );
export const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const shapes = {
  home: 'M3 11l9-8 9 8M5 9v12h5v-7h4v7h5V9',
  cup: 'M3 10h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 11h1.5a3 3 0 0 1 0 6h-2M7 7c-3-2 2-3 0-5m5 5c-3-2 2-3 0-5',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
  chat: 'M20 16a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 9h8m-8 4h5',
  lamp: 'M9 18c0-5-4-4-4-9a7 7 0 1 1 14 0c0 5-4 4-4 9zM10 22h4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  desk: 'M2 12h20v3H2zM4 15v6m15-6v6M8 12V7m-4 0h8l-2-5H6zM16 12V8h4v4',
  monitor: 'M2 4h20v13H2zM8 21h8M12 17v4',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1M10 18h4',
  focus: 'M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  terminal: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
  book: 'M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 1 0 0 4h13M17 17v4M8 7h7M8 11h4',
  close: 'M6 6l12 12M18 6 6 18',
  prev: 'M15 6l-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  nextarrow: 'M3 12h17m-7-7 7 7-7 7',
  send: 'm2 11 19-9-7 20-3-9zM11 13 21 2',
  code: 'm7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  enter: 'M20 5v10H5m4-4-4 4 4 4',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  check: 'm4 12 5 5 11-11',
  image: 'M3 3h18v18H3zM3 17l5-5 4 4 4-6 5 7M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  print: 'M6 9V3h12v6M6 18H2V9h20v9h-4M6 14h12v7H6zM18 11.5h1',
  note: 'M4 3h16v13l-5 5H4zM15 21v-5h5M8 8h8M8 12h4',
  export: 'M12 16V3M7 8l5-5 5 5M4 14v7h16v-7',
  play: 'M6 3v18l15-9z',
  save: 'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
  refresh: 'M20 11a8 8 0 1 0-1 5M20 5v6h-6',
  history: 'M3 11a9 9 0 1 1 1 6M3 5v6h6m3-4v6l4 2',
  table: 'M3 4h18v16H3zM3 9h18M9 9v11',
  volume: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3zm13-1 6 8m0-8-6 8',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.25M4 12h.25M4 18h.25',
};
export function icon(id) {
  return `<svg class="ico" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${shapes[id] || shapes.note}"/></svg>`;
}
export function icons(root = document) {
  for (const el of $$('[data-i]', root)) el.outerHTML = icon(el.dataset.i);
}
export function message(frame, type, extra = {}) {
  frame?.contentWindow?.postMessage({ type, ...extra }, location.origin);
}
export async function copy(s) {
  try {
    await navigator.clipboard.writeText(s);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = s;
    field.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
    ($('dialog[open]') || document.body).append(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {}
    field.remove();
    return ok;
  }
}
export function download(value, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(value instanceof Blob ? value : new Blob([value], { type: 'text/plain' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
export async function request(action, data, raw = false) {
  let response;
  try {
    response = await fetch('/api/' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch {
    throw Error('無法連線至本機伺服器。請確認遊戲啟動視窗仍開啟，再重試。');
  }
  if (!response.ok)
    throw Error((await response.json().catch(() => ({}))).error || '無法讀取資料，請稍後再試。');
  return raw ? response.blob() : response.json();
}
