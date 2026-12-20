import { $, $$, esc, icons, icon, message, copy } from './common.js';
import { host } from './host.js';
import { story } from './story.js';

icons();
const objects = {
  monitor: 'WordPress',
  phone: '舊手機',
  tower: '主機',
  photos: '照片',
  note: '便條紙',
  printer: '印表機',
};
const main = ['monitor', 'phone', 'tower'];
$('#markers').innerHTML = Object.entries(objects)
  .map(
    ([hit, name]) =>
      `<button type="button" class="spot ${main.includes(hit) ? 'main' : ''}" data-hit="${hit}" title="${name}" aria-label="${name}"><i></i><span>${name}</span></button>`,
  )
  .join('');

const desk = document.body,
  phone = $('#handset'),
  web = $('#web'),
  admin = $('#wp'),
  pop = $('#pop'),
  pad = $('#scratchpad'),
  padText = $('#pad-text');
const wide = matchMedia('(min-width: 960px) and (min-height:516px)');
const storage = 'corner.last-deployment.v2';
let toastTimer,
  mode = 'intro',
  panel = '',
  held = false,
  focus = 'desk',
  timer = null,
  was = 0;
function adminReady() {
  try {
    return !!admin.contentDocument.querySelector('.admin-menu');
  } catch {
    return false;
  }
}
const g = {
  state: null,
  local: {},
  notice,
  capture,
  persist,
  open,
  modal,
  close,
  look,
  sound,
  get mobile() {
    return !wide.matches;
  },
};
// The screen starts as a single browser with bookmarks; the WordPress tab unlocks once logged in.
const wp = {
  show(tab) {
    if (tab === 'admin' && !g.state?.logged_in) tab = 'site';
    admin.hidden = tab !== 'admin';
    web.hidden = tab !== 'site';
    for (const b of $$('[data-wp]')) b.setAttribute('aria-pressed', b.dataset.wp === tab);
    if (tab !== 'admin') return;
    if (g.state.logged_in && !adminReady()) admin.src = '/wp-admin/';
  },
  section(name) {
    const target = {
      dashboard: '/wp-admin/',
      backups: '/wp-admin/backup',
      posts: '/wp-admin/posts',
      media: '/wp-admin/media',
      api: '/wp-admin/api',
    }[name];
    capture().catch(() => {});
    if (!g.state?.logged_in) {
      this.show('site');
      if (target) message(web, 'go', { path: target });
      return;
    }
    this.show('admin');
    if (target) admin.src = target;
  },
};
const pc = host(g);
Object.assign(g, { wp, pc });
const book = story(g);

function notice(text, bad = false) {
  const el = $('#toast');
  el.hidden = false;
  el.classList.toggle('bad', bad);
  el.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), bad ? 4900 : 3300);
}
function modal(title, content, kind = '') {
  pop.innerHTML = `<header class="popup-head"><h2 id="popup-title">${esc(title)}</h2><button data-act="dismiss" title="關閉" aria-label="關閉">${icon('close')}</button></header>${content}`;
  pop.className = kind;
  pop.setAttribute('aria-labelledby', 'popup-title');
  if (!pop.open) pop.showModal();
  pop.scrollTop = 0;
}
function close() {
  if (pop.open) pop.close();
}
function sound(detail) {
  if (!g.local.mute) window.dispatchEvent(new CustomEvent('desk:sound', { detail }));
}
function camera(view) {
  focus = view === 'reset' ? 'desk' : view;
  desk.dataset.focus = focus;
  window.dispatchEvent(
    new CustomEvent('desk:focus', { detail: { view, finished: g.state?.restored } }),
  );
}
function persist() {
  if (!g.local.begun) return true;
  try {
    localStorage.setItem(storage, JSON.stringify({ version: 2, local: g.local }));
    return true;
  } catch {
    return false;
  }
}
function sync() {
  message(web, 'sync', { stage: g.state.stage });
  message(phone, 'sync', { stage: g.state.stage, site: g.state.site, photo: '' });
}
function stageName(n) {
  return n >= 4 ? 'done' : 'working';
}
function refresh() {
  desk.dataset.stage = stageName(g.state.stage);
  const adminTab = $('[data-wp=admin]');
  if (adminTab) adminTab.hidden = !g.state.logged_in;
  if (!g.state.logged_in && !admin.hidden) wp.show('site');
  sync();
  pc.refresh();
  book.status();
  $('#goal span').textContent = book.goal();
}
function apply(state) {
  const before = g.state?.stage ?? 0;
  const wasLogged = !!g.state?.logged_in;
  g.state = state;
  if (state.stage > before) {
    g.local.unread = true;
    sound(before >= 3 ? 'phone' : 'stamp');
    if (before < 4 && state.stage >= 4 && panel === 'monitor') wp.show('site');
  }
  if (state.logged_in && !adminReady()) admin.src = '/wp-admin/';
  if (wasLogged && !state.logged_in) admin.src = 'about:blank';
  refresh();
  if (!persist()) notice('無法自動存檔，僅保留這次開啟的進度。', true);
  was = state.stage;
}
async function capture() {
  const r = await fetch('/api/state', { cache: 'no-store' });
  if (!r.ok) throw Error('無法連線至本機伺服器。請確認遊戲視窗仍開啟。');
  apply(await r.json());
}
function poll() {
  capture().catch((err) => notice(err.message, true));
}
function showPhone(view) {
  message(phone, 'show', view || {});
}
function layout(next, view) {
  $('#toast').hidden = true;
  const was = mode;
  mode = next;
  desk.dataset.mode = mode;
  $('#hud').hidden = mode === 'intro';
  $('#intro').hidden = mode !== 'intro';
  $('#monitor').hidden = panel !== 'monitor';
  $('#tower').hidden = panel !== 'tower';
  $('#phone').hidden = !held;
  for (const b of $$('#dock [data-open]')) {
    const hit = b.dataset.open;
    b.setAttribute(
      'aria-pressed',
      hit === panel || (hit === 'phone' && held) || (hit === 'desk' && (mode === 'desk' || mode === 'look')),
    );
  }
  for (const b of $$('[data-act=split]')) {
    b.hidden = !wide.matches;
    b.title = held ? '放下手機' : '並排查看手機';
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-pressed', held);
  }
  if (held && view) showPhone(view);
  if (!held) message(phone, 'suspend');
  if (panel === 'tower') pc.focus();
  if (mode === 'desk' && was !== 'desk') $('#dock [data-open=desk]').focus({ preventScroll: true });
}
function clearNote() {
  $('#case-note').hidden = true;
  $('#case-note').replaceChildren();
  delete desk.dataset.trace;
}
function open(target, view) {
  close();
  clearNote();
  if (target === 'phone') {
    if (!wide.matches) panel = '';
    held = true;
  } else if (target === 'desk') {
    panel = '';
    held = false;
  } else if (target === 'monitor' || target === 'tower') {
    panel = target;
    held = wide.matches && held;
  } else return;
  if (target === 'monitor') wp.show(g.state.logged_in ? 'admin' : 'site');
  layout(panel ? 'tools' : held ? 'phone' : 'desk', view);
  camera(panel || 'desk');
  if (target !== 'desk') sound('click');
}
function drop() {
  if (!held) return;
  held = false;
  open(panel || 'desk');
}
function closePanel() {
  panel = '';
  open(held ? 'phone' : 'desk');
}
function look(name, html) {
  close();
  clearNote();
  held = false;
  panel = '';
  layout('look');
  camera(name);
  const box = $('#case-note');
  box.innerHTML = html;
  box.hidden = false;
  box.querySelector('button')?.focus({ preventScroll: true });
}
function hit(name) {
  if (mode === 'look') {
    if (name === 'receipt' && focus === 'printer') book.action(name);
    if (name === 'reverse' || name === 'photos') book.object(name);
    return;
  }
  if (mode !== 'desk') return;
  if (main.includes(name)) open(name);
  else book.object(name);
}
function begin() {
  if (!g.state) return;
  g.local.begun = true;
  open('desk');
  sound('turn');
  if (!persist()) notice('瀏覽器無法自動存檔。', true);
}
function options() {
  const soundButton =
    desk.dataset.scene === 'ready'
      ? `<button data-act="sound">${icon(g.local.mute ? 'mute' : 'volume')}音效<span>${g.local.mute ? '關' : '開'}</span></button>`
      : '';
  modal(
    '遊戲選單',
    `<div class="settings">
   <button data-act="how">${icon('book')}遊戲說明</button>${soundButton}
   <button data-act="objects">${icon('desk')}桌上物件</button>
   <button data-act="new">${icon('refresh')}重新開始</button>
   <small>網站狀態存在這台伺服器。重新開始會清掉四個關卡的進度。</small>
  </div>`,
  );
}
function replaceSave() {
  localStorage.removeItem(storage);
  localStorage.removeItem('corner.phone.unlocked.v1');
  fetch('/api/reset', { method: 'POST' }).finally(() => location.reload());
}
function how() {
  modal(
    '遊戲說明',
    `<div class="prose">
  <p>室友阿哲剛把部落格搬到新主機，明天正式切 DNS 前請懂資安的你從外面試打健檢，並測試還原 API 能不能把 11 月 12 日的快照拉回來。</p>
  <p>站台在 <code>${esc(location.origin)}</code>。依序找出四個設定疏失並觸發還原，最後到印表機領取檢測回條。</p>
  <p>螢幕上是真的網站，也能用 curl、DevTools 或 Python 從外面直接打。桌上的舊手機已上鎖，不影響通關，想看背景故事可從後台未公開草稿找密碼。</p>
  <p>需要提示時按右上角的燈泡，點下方「筆記」可開剪貼簿暫存線索。</p></div>
  <div class="actions"><button class="cta" data-act="dismiss">繼續</button></div>`,
  );
}
function objectList() {
  const symbols = {
    monitor: 'monitor',
    phone: 'phone',
    tower: 'terminal',
    photos: 'image',
    note: 'note',
    printer: 'print',
  };
  const list = Object.entries(objects)
    .map(
      ([id, name]) =>
        `<button data-act="choose-object" data-object="${id}">${icon(symbols[id])}${name}</button>`,
    )
    .join('');
  modal('桌上物件', `<div class="settings">${list}</div>`);
}
window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data) return;
  const d = e.data,
    hand = e.source === phone.contentWindow;
  if (!hand && e.source !== web.contentWindow && e.source !== admin.contentWindow) return;
  if (!g.state) return;
  switch (d.type) {
    case 'site-ready':
    case 'phone-ready':
      sync();
      break;
    case 'frame-path':
      if (d.path && d.path.startsWith('/wp-admin')) capture().catch(() => {});
      break;
    case 'browse':
      break;
    case 'phone-exit':
      if (hand) drop();
      break;
    case 'site-back':
      wp.show('admin');
      break;
    case 'notice':
      notice(d.text);
      break;
  }
});
function togglePad(force) {
  const show = typeof force === 'boolean' ? force : pad.hidden;
  pad.hidden = !show;
  $('[data-act=notes]').setAttribute('aria-pressed', show);
  if (show) padText.focus({ preventScroll: true });
}
function syncPad() {
  padText.value = g.local.notes || '';
  $('[data-act=pad-clear]').disabled = !padText.value;
}
padText.addEventListener('input', () => {
  g.local.notes = padText.value;
  $('[data-act=pad-clear]').disabled = !padText.value;
  persist();
});
let downOnBackdrop = false;
let downOutsidePop = false;
let downX = 0;
let downY = 0;
document.addEventListener('pointerdown', (e) => {
  downX = e.clientX;
  downY = e.clientY;
  if (pop.open) {
    const r = pop.getBoundingClientRect();
    downOutsidePop =
      e.target === pop &&
      (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom);
    downOnBackdrop = false;
    return;
  }
  downOutsidePop = false;
  downOnBackdrop =
    mode !== 'intro' &&
    !e.target.closest('.pane, #phone, #bar, #dock, #case-note, #pop, #scratchpad');
});
document.addEventListener('click', async (e) => {
  const moved = Math.hypot(e.clientX - downX, e.clientY - downY) >= 6;
  if (e.target === pop) {
    if (downOutsidePop && !moved) close();
    downOutsidePop = false;
    return;
  }
  if (
    downOnBackdrop &&
    !moved &&
    !pop.open &&
    !e.target.closest('.pane, #phone, #bar, #dock, #case-note, #pop, #scratchpad')
  ) {
    downOnBackdrop = false;
    if (!pad.hidden) {
      togglePad(false);
      return;
    }
    if (mode === 'tools' || mode === 'phone') {
      open('desk');
      return;
    }
  }
  downOnBackdrop = false;
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const { hit: id, open: target, act, wp: tab } = b.dataset;
  if (id) {
    hit(id);
    return;
  }
  if (target) {
    if (target === 'phone' && held && !desk.dataset.trace) drop();
    else open(target);
    return;
  }
  if (tab) {
    wp.show(tab);
    return;
  }
  if (!act) return;
  switch (act) {
    case 'begin':
      begin();
      break;
    case 'options':
      options();
      break;
    case 'sound':
      g.local.mute = !g.local.mute;
      persist();
      sound('phone');
      options();
      break;
    case 'dismiss':
      close();
      break;
    case 'how':
      how();
      break;
    case 'objects':
      objectList();
      break;
    case 'choose-object':
      open('desk');
      hit(b.dataset.object);
      break;
    case 'new':
      modal(
        '重新開始',
        `<p>伺服器會重建虛擬主機、清掉四關進度與登入狀態。確定嗎？</p><div class="actions"><button class="subtle" data-act="options">取消</button><button class="danger" data-act="confirm-new">重新開始</button></div>`,
      );
      break;
    case 'confirm-new':
      replaceSave();
      break;
    case 'close-panel':
      closePanel();
      break;
    case 'close-phone':
      drop();
      break;
    case 'reset-view':
      camera('reset');
      break;
    case 'split':
      if (held) drop();
      else open('phone');
      break;
    case 'album':
      open('phone', { view: 'album' });
      break;
    case 'notes':
      togglePad();
      break;
    case 'pad-close':
      togglePad(false);
      break;
    case 'pad-clear':
      padText.value = '';
      g.local.notes = '';
      $('[data-act=pad-clear]').disabled = true;
      persist();
      padText.focus({ preventScroll: true });
      break;
    case 'pad-copy':
      if (!padText.value) {
        notice('筆記本是空的。');
      } else if (await copy(padText.value)) {
        notice('已複製筆記內容。');
      } else {
        padText.select();
      }
      break;
    case 'reload':
      location.reload();
      break;
    default:
      await book.action(act, b);
  }
});
window.addEventListener('desk:hit', (e) => hit(e.detail));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || mode === 'intro' || pop.open || e.isComposing) return;
  if (!pad.hidden) {
    togglePad(false);
    return;
  }
  if (panel === 'tower' && pc.back()) return;
  if (held) drop();
  else open('desk');
});
wide.addEventListener('change', () => {
  if (!wide.matches && panel && held) panel = '';
  layout(panel ? 'tools' : held ? 'phone' : mode);
});
async function init() {
  let saved;
  try {
    saved = localStorage.getItem(storage);
  } catch {}
  try {
    if (saved) g.local = JSON.parse(saved).local || {};
  } catch {}
  syncPad();
  try {
    await capture();
    $('[data-act=begin]').disabled = false;
    if (g.local.begun) open('desk');
    timer = setInterval(poll, 1500);
  } catch (err) {
    const fault = $('#fault');
    fault.hidden = false;
    fault.innerHTML = `<p>${esc(err.message)}</p><div class="actions"><button class="subtle" data-act="reload">重試</button></div>`;
  }
}
init();
import('./scene.js').then(() => camera(focus)).catch(() => (desk.dataset.scene = 'still'));

