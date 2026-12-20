import { makeView } from './view.js';
import { initial, validFilm, pins, move } from './film.js';
import { clues } from './props.js';
import { sound } from './audio.js';
import { keep } from './souvenir.js';
import {
  $,
  esc,
  hour,
  icon,
  btn,
  close,
  next,
  targets,
  tray,
  dialogue,
  searchHits,
  ticketLabel,
} from './shared.js';
import { contents, selection, matches, goal, imprint } from './layout.js';
import { emptyBench, plot, orderOf, drawing, saveAs, exportKit, runBench, spec, replyLimit } from './press.js';

const web = new URLSearchParams(location.search).get('mode') !== 'story';
const edition = web ? 'Web 實作版' : '故事版';
const key = web ? 'corner.book.web.v1' : 'corner.book.v2';
const modal = $('#modal'),
  panel = $('#panel'),
  head = $('#head'),
  toolbar = $('#tray');
const start = () => ({
  proof: { web },
  step: 'read',
  view: 'desk',
  film: initial(),
  seen: false,
  found: [],
  pawn: 0,
  lab: emptyBench(),
  cmd: 'print ',
  log: [],
  lines: [],
  walk: 0,
  opposite: 0,
  lifted: false,
  sound: false,
  searching: false,
  query: '',
  day: '',
  powered: false,
  printed: false,
});
let g = start(),
  scene,
  busy = false,
  saved = true,
  noticeTimer;
function remember() {
  const save = { ...g, page: undefined, log: undefined };
  try {
    localStorage.setItem(key, JSON.stringify(save));
  } catch {
    if (saved) notice('瀏覽器無法保存進度。關掉這頁之前，可以繼續玩。');
    saved = false;
  }
}
function notice(text) {
  clearTimeout(noticeTimer);
  const n = $('#notice');
  n.textContent = text;
  n.hidden = !text;
  if (text) noticeTimer = setTimeout(() => (n.hidden = true), 4600);
}
const play = name => {
  if (g.sound) sound(name);
};
async function pageFor(proof) {
  const r = await fetch('/page', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(proof),
  });
  if (!r.ok) throw Error('Cannot open page');
  return r.json();
}
async function advance(changes, stage) {
  if (busy) return false;
  const proof = { ...g.proof, ...changes };
  busy = true;
  try {
    const page = await pageFor(proof);
    if (page.stage !== stage) {
      const msg = page.problem || '先翻開九月二十五日那一頁，放下紙人。';
      if (g.view === 'console') log(msg);
      else notice(msg);
      return false;
    }
    if (page.job) proof.job = page.job;
    g.proof = proof;
    g.page = page;
    g.step = stage;
    return true;
  } catch {
    notice('書桌暫時沒回應。請確認遊戲還開著，再試一次。');
    return false;
  } finally {
    busy = false;
  }
}

function sync(operation) {
  const state = {
    view: g.view,
    step: ['reverse', 'compare', 'end'].includes(g.view) ? 'reverse' : g.view,
    pins: pins(g.film),
    pawn: g.pawn,
    guess: g.proof.guess,
    stamped: !!g.page.draft,
    opposite: ['compare', 'end'].includes(g.view) ? 1 : g.opposite,
    walk: g.walk,
    ink: plot(g),
    lifted: g.lifted,
    printed: g.printed,
    powered: g.powered,
  };
  const halo = $('.halo');
  if (halo) halo.style.opacity = state.opposite >= 0.58 ? '1' : '0';
  scene.refresh(state, operation);
  remember();
}

function markers() {
  $('#targets').innerHTML = targets(g);
}
function header() {
  document.title = '角落　19:51　／　' + edition;
  document.body.dataset.edition = web ? 'web' : 'story';
  $('#edition').textContent = edition;
  const toggle = $('[data-action=sound]');
  toggle.innerHTML = icon(g.sound ? 'sound' : 'mute');
  toggle.setAttribute('aria-label', g.sound ? '關閉音效' : '開啟音效');
  toggle.title = toggle.getAttribute('aria-label');
  toggle.setAttribute('aria-pressed', g.sound);
  $('[data-action=menu]').innerHTML = icon('menu');
}

function show(view, operation = 'open', focus = true) {
  const desk = view === 'desk';
  notice('');
  if (view !== g.view && g.view === 'console') g.cmd = $('#cmd')?.value ?? g.cmd;
  if (view !== g.view && g.view === 'cup') g.lifted = false;
  g.view = view;
  document.body.dataset.view = view;
  document.body.dataset.stage = g.step;
  panel.hidden = desk;
  head.classList.toggle('inside', !desk);
  toolbar.hidden = !desk;
  toolbar.innerHTML = desk ? tray(g) : '';
  panel.innerHTML = desk ? '' : contents(g);
  markers();
  sync(operation);
  if (!desk && focus) panel.focus({ preventScroll: true });
  if (view === 'console') {
    const terminal = $('#cmd');
    if (terminal) {
      if (matchMedia('(pointer:fine)').matches) terminal.focus({ preventScroll: true });
      terminal.setSelectionRange(terminal.value.length, terminal.value.length);
      $('.scroll').scrollTop = $('.scroll').scrollHeight;
    }
  }
  if (view === 'phone' && g.searching && focus && matchMedia('(pointer:fine)').matches)
    $('#search')?.focus({ preventScroll: true });
  if (view === 'press' && g.lab.reply) $('#reply').scrollIntoView({ block: 'nearest' });
  if (view === 'end') {
    const el = $('.last');
    if (el.scrollHeight > el.clientHeight) el.scrollTop = el.scrollHeight;
  }
}
function refreshMap(operation, focus) {
  const prev = $('.scroll')?.scrollTop || 0;
  const el = document.activeElement;
  const key = focus || el?.dataset?.action;
  panel.innerHTML = contents(g);
  if ($('.scroll')) $('.scroll').scrollTop = prev;
  markers();
  sync(operation);
  if (key && /^[a-z0-9]+$/.test(key)) {
    const next =
      panel.querySelector('[data-action="' + key + '"]:not(:disabled)') ||
      $('#targets [data-item="' + key + '"]');
    next?.focus({ preventScroll: true });
  }
}
function visit(name) {
  if (g.view === 'desk' || name !== g.view) play('paper');
  if (name === 'phone') {
    if (g.step === 'thread') {
      show('thread');
      return;
    }
    g.seen = true;
    g.searching = g.step === 'find' && g.found.length === 3;
    g.day = '';
    show('phone');
    return;
  }
  if (name === 'book') {
    g.seen = true;
    const dest = {
      read: 'book',
      find: 'book',
      press: 'press',
      align: 'align',
      window: 'window',
      thread: 'draft',
      pull: 'pull',
      reverse: 'reverse',
      compare: 'compare',
      end: 'end',
    };
    show(dest[g.step]);
    return;
  }
  if (name === 'tower') {
    g.powered = true;
    show(g.step === 'press' ? 'press' : 'console');
    return;
  }
  if (name === 'printer' && g.printed) {
    show('console');
    return;
  }
  if (clues.some(c => c.id === name) && !g.found.includes(name) && name !== 'cup') g.found.push(name);
  show(name);
}
function mark(id) {
  if (busy) return;
  if (id === 'draft' || id === 'lift') {
    act(id);
    return;
  }
  if (!/^[1-9]$/.test(id)) {
    visit(id);
    return;
  }
  if (!['book', 'align'].includes(g.view)) return;
  g.pawn = Number(id);
  play('tick');
  refreshMap('place', id);
}
function slide(action) {
  if (g.view !== 'align') return;
  const film = move(g.film, action);
  if (pins(film).join() === pins(g.film).join()) return;
  g.film = film;
  play('paper');
  notice('');
  refreshMap(['turn', 'flip'].includes(action) ? action : 'slide');
}

function log(message) {
  g.log.push(message);
  if (g.log.length > 6) g.log.splice(0, g.log.length - 6);
  const el = $('#log');
  if (!el) return;
  el.innerHTML = g.log.map(m => '<samp>' + esc(m) + '</samp>').join('');
  $('.scroll').scrollTop = $('.scroll').scrollHeight;
  $('#cmd').focus({ preventScroll: true });
}
async function shell() {
  const input = $('#cmd');
  if (!input || busy) return;
  const line = input.value.normalize('NFKC').trim();
  if (!line) return;
  const [op, ...args] = line.toLowerCase().split(/\s+/);
  g.previous = line;
  log('› ' + line);
  input.value = '';
  g.cmd = '';
  play('tick');
  switch (op) {
    case 'clear':
      g.log = [];
      $('#log').innerHTML = '';
      break;
    case 'ls':
      log(clues.map(c => c.letter + '  ' + ticketLabel(g, c)).join('\n'));
      break;
    case 'help':
      log('ls　查票根\nprint　後面接三個四碼日期\nclear　清空畫面\n↑　帶回上次的指令');
      break;
    case 'print':
      if (args.length !== 3 || !args.every(d => /^\d{4}$/.test(d))) {
        log('請在 print 後面填三個四碼日期，中間留一格。');
        break;
      }
      if (!g.proof.guess) {
        log('先在立體書裡放好紙人。');
        break;
      }
      if (await advance({ dates: args }, 'press')) {
        g.cmd = line;
        g.found = clues.map(c => c.id);
        play('tick');
        show('press');
      }
      break;
    default:
      log('印表機沒有這個指令。輸入 help 可以查用法。');
  }
  remember();
}

function pickLine(button) {
  const id = Number(button.dataset.id),
    selected = g.lines.includes(id);
  if (selected) g.lines = g.lines.filter(x => x !== id);
  else {
    if (g.lines.length >= 2) g.lines = [];
    g.lines.push(id);
    g.lines.sort((a, b) => a - b);
  }
  for (const b of panel.querySelectorAll('[data-action=choose]')) {
    const index = g.lines.indexOf(Number(b.dataset.id));
    b.classList.toggle('chosen', index >= 0);
    b.setAttribute('aria-pressed', index >= 0);
    b.querySelector('i').textContent = index >= 0 ? String(index + 1) : '';
  }
  $('#rangeText').textContent = selection(g);
  $('[data-action=attach]').disabled = g.lines.length !== 2;
  play('tick');
  notice('');
  remember();
}
function dragTab(input) {
  const other = g.view === 'reverse',
    key = other ? 'opposite' : 'walk';
  const done = g[key] >= 0.99,
    t = +input.value / 100;
  g[key] = t;
  input.style.setProperty('--value', input.value + '%');
  $('#clock').textContent = hour(input.dataset.from, input.dataset.to, t);
  if (done !== t >= 0.99) {
    const chat = $('.liveChat');
    if (other) chat.innerHTML = dialogue(g.page.start, { other: true, limit: t >= 0.99 ? 6 : 4 });
    else
      chat.innerHTML = dialogue(
        { ...g.page.monday, lines: g.page.monday.lines.slice(7) },
        { limit: t >= 0.99 ? 7 : 4 }
      );
    const parent = chat.parentNode;
    parent.scrollTop = parent.scrollHeight;
    panel.querySelector('footer .primary').disabled = t < 0.99;
    if (t >= 0.99) play('phone');
  }
  sync('live');
}
let previousFocus;
function openDialog(html) {
  if (!modal.open) previousFocus = document.activeElement;
  modal.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function popup(title, html) {
  openDialog(`<div class="bar"><h2 id="dialogTitle">${title}</h2>${close('close', '關閉')}</div>${html}`);
}
function objects() {
  const list = [
    ['phone', '阿哲的手機'],
    ['book', '立體書'],
    ['tower', '主機'],
    ['note', '便條紙'],
    ['printer', '印表機'],
    ['cup', '咖啡杯'],
    ['photos', '佈告欄'],
  ];
  if (g.page.draft) list.push(['draft', '未發表的草稿']);
  if (g.page.monday) list.push(['reread', '九月十八日的私訊']);
  if (g.page.ticket) list.push(['reward', '最後一張票根']);
  popup(
    '桌上物件',
    '<div class="items">' + list.map(([id, title]) => btn(id, title + icon('right'))).join('') + '</div>'
  );
}
// A hint is a voluntary nudge. Opening it again, even from an older save,
// never reveals the follow-up without a second action.
function help(more = false) {
  const topic = g.view === 'pull' || g.view === 'reverse' ? g.view : g.step;
  const tips = {
    read: ['看看手機。小芸想跟阿哲講電話，他怎麼回她？', '憑第一個印象把紙人放在書上。鉛筆做的記號還能改。'],
    find: [
      '找找桌上印著 CORNER 的小紙片。有一張只露出一圈紙邊。',
      '票根上只有小芸說過的話。這些話還在哪裡出現過？',
    ],
    press: web
      ? ['校樣上有兩種版面。阿哲說一人留一半，另一半呢？', '紙上讀得通的那句話，在 HTML 裡也照這個順序排嗎？']
      : [
          '規格表把讀檔和回傳分成兩列。試印單能幫你確認哪一列？',
          '印頭可以兩次經過同一個座標。光看座標，分得出哪一次先到嗎？',
        ],
    align: ['翻翻那三天的私訊。每次都是誰先說自己到了？', '小芸說出紙上那句話的時候，兩個人還在剛碰面的地方嗎？'],
    window: ['看看紙屋裡亮著燈的那扇窗。'],
    thread: ['看最後兩句。阿哲說他一路上都在做什麼？', '阿哲答應的時候，已經看得見她了嗎？'],
    pull: ['把底下的拉條往右拉到底。也可以用鍵盤選到拉條，再按 End。'],
    reverse: ['慢慢把紙條拉出來。注意她回訊息以前，書上有什麼變化。'],
    compare: ['把書翻回去，讀讀阿哲那晚傳的訊息。', '他在手機上給的理由，跟他寫在草稿裡的話，哪裡對不上？'],
    end: ['點「取下票根」可以帶走這一頁，也能再從兩邊各看一次。'],
  }[topic];
  const count = more ? tips.length : 1;
  popup(
    tips.length > 1 ? `提示　${count} / ${tips.length}` : '提示',
    `<div class="prose">${tips
      .slice(0, count)
      .map(t => '<p>' + t + '</p>')
      .join('')}</div>
    <footer>${count < tips.length ? btn('more', '再看一則') : ''}${next('close', '繼續玩')}</footer>`
  );
  if (more) modal.querySelector('footer button').focus({ preventScroll: true });
}
function options() {
  popup(
    '19:51　／　' + edition,
    `<div class="prose"><p>按住空白處拖曳，可以轉動視角。滑鼠滾輪能拉近或拉遠。也可以從「桌上物件」直接選。</p>
   <p>Web 實作版需要寫程式。故事版有內建工作台。${saved ? '兩版各自存檔，切換後可以再回來。' : '這次無法儲存進度。'}</p></div>
   <div class="items">${btn('objects', '桌上物件') + btn('hint', '提示') + btn('desk', '回到書桌') + btn('edition', web ? '切換到故事版' : '切換到 Web 實作版') + btn('restart', '重新開始')}</div>`
  );
}
function reward() {
  popup(
    '最後一頁完成了',
    `<div class="prose">
    ${imprint(g)}
    <div class="final-ticket"><small>Ｃ Ｏ Ｒ Ｎ Ｅ Ｒ</small><strong>19:51</strong>
    <code>${esc(g.page.ticket)}</code></div>
    <p>${btn('download', icon('save') + ' 留下票根', 'primary')} ${btn('copy', '複製 Flag')}</p></div>
    <footer>${btn('again', '再看一次')}${btn('desk', '回書桌')}</footer>`
  );
}

async function act(id, b) {
  if (busy) return;
  if (
    !['hint', 'menu', 'more', 'objects', 'restart', 'reward', 'copy', 'download', 'reread', 'image'].includes(
      id
    ) &&
    modal.open
  )
    modal.close();
  switch (id) {
    case 'home':
    case 'desk':
      show('desk');
      return;
    case 'menu':
      options();
      return;
    case 'goal':
      openDialog(goal(g));
      return;
    case 'objects':
      objects();
      return;
    case 'edition':
      location.assign(web ? '/?mode=story' : '/?mode=web');
      return;
    case 'restart':
      popup(
        '要重新開始嗎？',
        `<div class="prose"><p>這會清掉${edition}的進度。其他版本會保留。</p></div><footer>` +
          btn('close', '取消') +
          btn('restart-confirm', '重新開始', 'primary') +
          '</footer>'
      );
      return;
    case 'restart-confirm':
      if (await advanceClear()) {
        play('paper');
        show('desk');
        openDialog(goal(g));
      }
      return;
    case 'sound':
      g.sound = !g.sound;
      header();
      play('phone');
      remember();
      return;
    case 'hint':
      help();
      return;
    case 'more':
      help(true);
      return;
    case 'close':
      return;
    case 'reset':
      scene.reset();
      return;
    case 'image': {
      const photo = g.page.days.flatMap(day => day.lines).find(l => l.image === b.dataset.photo);
      if (photo)
        popup(esc(photo.alt), `<img class="enlarge" src="/photos/${esc(photo.image)}" alt="${esc(photo.alt)}">`);
      return;
    }
    case 'phone':
    case 'tower':
    case 'book':
    case 'printer':
    case 'cup':
    case 'photos':
    case 'note':
      visit(id);
      return;
    case 'kit':
    case 'bench':
    case 'press':
    case 'import-job':
    case 'save-job':
    case 'send-job':
    case 'spec':
    case 'reel':
    case 'sample':
    case 'unseal':
    case 'seal':
    case 'point':
    case 'undo':
    case 'empty':
    case 'decrypt-again':
      await machine(id, b);
      return;
    case 'lift':
      if (!g.found.includes('cup')) g.found.push('cup');
      g.lifted = true;
      play('lift');
      show('cup', 'lift');
      return;
    case 'latest':
      g.searching = false;
      g.day = '';
      show('phone');
      return;
    case 'search':
      g.searching = !!g.page.days;
      g.day = '';
      show('phone');
      return;
    case 'match': {
      g.searching = false;
      g.day = b.dataset.date;
      show('phone');
      const m = b.dataset.line;
      if (m) $('[data-id="' + m + '"]')?.scrollIntoView({ block: 'center', behavior: 'instant' });
      return;
    }
    case 'guess':
      if (g.pawn && (await advance({ guess: g.pawn }, 'find'))) {
        play('paper');
        show('desk');
      }
      return;
    case 'left':
    case 'up':
    case 'right':
    case 'down':
    case 'flip':
    case 'turn':
      slide(id);
      return;
    case 'stamp':
      if (await advance({ pins: pins(g.film), pawn: g.pawn }, 'window')) {
        play('stamp');
        show('window');
      }
      return;
    case 'draft':
      play('paper');
      show('draft');
      return;
    case 'thread':
      if (g.proof.lines?.length) {
        act('reread');
        return;
      }
      if (g.proof.opened || (await advance({ opened: true }, 'thread'))) {
        play('paper');
        show('thread');
      }
      return;
    case 'choose':
      pickLine(b);
      return;
    case 'attach':
      if (g.lines.length === 2 && (await advance({ lines: g.lines }, 'pull'))) {
        play('stamp');
        show('pull');
      }
      return;
    case 'reread':
      popup('九月十八日', '<div class="messages">' + dialogue(g.page.monday) + '</div>');
      return;
    case 'reverse':
      if (g.walk >= 0.99 && (g.proof.reverse || (await advance({ reverse: true }, 'reverse')))) {
        g.opposite = 0;
        play('turn');
        show('reverse');
      }
      return;
    case 'finish':
      if (g.opposite >= 0.99 && (g.proof.finish || (await advance({ finish: true }, 'compare')))) {
        play('paper');
        show(g.proof.match ? 'end' : 'compare');
      }
      return;
    case 'back-side':
      g.opposite = 1;
      show('reverse');
      return;
    case 'link':
      if (await advance({ search: g.lookup, match: Number(b.dataset.index) }, 'end')) {
        play('end');
        show('end');
      }
      return;
    case 'again':
      g.walk = 0;
      g.opposite = 0;
      play('paper');
      show('pull');
      return;
    case 'reward':
      reward();
      return;
    case 'download':
      keep(g);
      return;
    case 'copy':
      try {
        await navigator.clipboard.writeText(g.page.ticket);
        b.textContent = '已複製';
      } catch {
        const r = document.createRange();
        r.selectNodeContents($('.final-ticket code'));
        getSelection().removeAllRanges();
        getSelection().addRange(r);
        b.textContent = '請手動複製';
      }
      return;
  }
}
async function advanceClear() {
  try {
    const page = await pageFor({});
    g = { ...start(), page, sound: g.sound };
    return true;
  } catch {
    notice('書桌暫時沒回應。原來的進度會保留。');
    return false;
  }
}

async function searchLater() {
  if (busy) return;
  const word = $('#pair').value.trim();
  notice('');
  if (!word) {
    notice('輸入兩個字再搜尋。');
    return;
  }
  busy = true;
  try {
    const page = await pageFor({ ...g.proof, search: word });
    if (page.problem) {
      notice(page.problem);
      return;
    }
    if (g.view !== 'compare') return;
    play('tick');
    g.page = page;
    g.lookup = word;
    g.proof.search = word;
    $('#answers').innerHTML = matches(g);
    $('#answers').scrollTop = 0;
    $('#pair').blur();
    remember();
  } catch {
    notice('手機暫時沒回應。再試一次。');
  } finally {
    busy = false;
  }
}
function events() {
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.disabled || busy) return;
    if (b.dataset.action) act(b.dataset.action, b);
    else if (b.dataset.item) mark(b.dataset.item);
  });
  document.addEventListener('keydown', e => {
    if (modal.open || busy || e.isComposing) return;
    if (e.key === 'Escape' && g.view !== 'desk') {
      show('desk');
      return;
    }
    if (e.target.id === 'cmd' && e.key === 'ArrowUp' && g.previous) {
      e.preventDefault();
      e.target.value = g.previous;
      return;
    }
    if (g.view === 'align' && !e.metaKey && !e.altKey && !e.ctrlKey) {
      const m = {
        ArrowLeft: 'left',
        ArrowRight: 'right',
        ArrowUp: 'up',
        ArrowDown: 'down',
        r: 'turn',
        f: 'flip',
      }[e.key];
      if (m) {
        e.preventDefault();
        slide(m);
      }
    }
  });
  panel.addEventListener('submit', e => {
    if (e.target.id === 'proof') return;
    e.preventDefault();
    if (e.target.id === 'shell') shell();
    if (e.target.id === 'lookup') searchLater();
  });
  panel.addEventListener('input', e => {
    switch (e.target.id) {
      case 'reply':
        g.lab.reply = e.target.value.trim();
        $('[data-action=send-job]').disabled = !g.lab.reply;
        remember();
        break;
      case 'info':
        g.lab.info = e.target.value;
        g.lab.sample = false;
        if ($('[data-action=sample]')) $('[data-action=sample]').textContent = '驗證 sample.jwe';
        remember();
        break;
      case 'order':
        g.lab.order = e.target.value;
        refreshOrder();
        break;
      case 'search':
        g.query = e.target.value;
        $('#hits').innerHTML = searchHits(g.page, g.query);
        $('#hits').scrollTop = 0;
        remember();
        break;
      case 'cmd':
        g.cmd = e.target.value;
        remember();
        break;
      case 'handle':
        dragTab(e.target);
        break;
    }
  });
  panel.addEventListener('change', e => {
    if (e.target.id === 'replyFile') loadFile(e.target.files[0]);
  });
  modal.addEventListener('click', e => {
    if (e.target === modal && e.target.getBoundingClientRect().left > e.clientX) modal.close();
  });
  modal.addEventListener('close', () => {
    if (!modal.open && document.activeElement === document.body && previousFocus?.isConnected)
      previousFocus.focus({ preventScroll: true });
  });
}
async function init() {
  let save;
  try {
    save = JSON.parse(localStorage.getItem(key));
  } catch {}
  if (
    save &&
    validFilm(save.film) &&
    Array.isArray(save.found) &&
    Array.isArray(save.lines) &&
    save.proof &&
    !!save.proof.web === web &&
    !(web && save.view === 'bench') &&
    typeof save.cmd === 'string'
  ) {
    const page = await pageFor(save.proof).catch(() => null);
    if (page && page.stage === save.step && !page.problem) g = { ...g, ...save, page };
  }
  const fresh = !g.page;
  g.page ??= await pageFor({});
  await Promise.race([
    document.fonts.load('600 16px "Corner Serif"').catch(() => {}),
    new Promise(r => setTimeout(r, 800)),
  ]);
  scene = makeView(mark, slide, t => {
    const input = $('#handle');
    if (input && !busy) {
      input.value = Math.round(t * 100);
      dragTab(input);
    }
  });
  events();
  header();
  const resume = g.view;
  show(resume, 'start', false);
  $('#loading').hidden = true;
  if (fresh) openDialog(goal(g));
}
init().catch(err => {
  console.error(err);
  $('#loading').innerHTML = '書桌沒有打開。' + btn('reload', '重新載入');
  $('#loading button').onclick = () => location.reload();
});
function refreshOrder() {
  const ids = orderOf(g.lab);
  $('#total').textContent = ids.length + ' / ' + g.lab.rows.length;
  for (const row of panel.querySelectorAll('[data-action=point]'))
    row.setAttribute('aria-pressed', ids.includes(row.dataset.row));
  $('#path').innerHTML = drawing(plot(g));
  sync('live');
}
async function loadFile(file) {
  if (!file) return;
  if (!/\.jwe$/i.test(file.name) || file.size > replyLimit) {
    notice('請選擇 16 KB 以內的 .jwe 回傳檔。');
    return;
  }
  try {
    const text = (await file.text()).trim();
    if (g.view !== 'press') return;
    if (!/^[\w-]+\.\.[\w-]+\.[\w-]+\.[\w-]+$/.test(text)) {
      notice('這份檔案沒有完整的五段 JWE。');
      return;
    }
    g.lab.reply = text;
    show('press');
  } catch {
    notice('瀏覽器讀不到這份檔案。也可以直接貼上 JWE。');
  }
}
async function machine(id, b) {
  const lab = g.lab;
  switch (id) {
    case 'kit':
      try {
        await exportKit(g.proof);
      } catch {
        notice('無法下載材料包。請檢查遊戲主機是否還開著。');
      }
      return;
    case 'spec':
      popup('R–03　檔案規格', spec(web));
      return;
    case 'press':
    case 'bench':
      if (web && id === 'bench') return;
      show(id);
      return;
    case 'import-job':
      $('#replyFile').click();
      return;
    case 'save-job':
      saveAs(new Blob([lab.reply], { type: 'text/plain' }), 'reply.jwe');
      return;
    case 'send-job':
      if (!lab.reply) {
        notice('請先交回一份 JWE。');
        return;
      }
      if (await advance({ reply: lab.reply.trim() }, 'align')) {
        g.printed = true;
        g.lab = emptyBench();
        play('print');
        show('printer', 'print');
      }
      return;
    case 'reel': {
      const date = b.dataset.date;
      lab.selected = lab.selected.includes(date)
        ? lab.selected.filter(d => d !== date)
        : lab.selected.concat(date);
      lab.sample = false;
      b.setAttribute('aria-pressed', lab.selected.includes(date));
      for (const row of panel.querySelectorAll('.reel'))
        row.querySelector('b').textContent = 'ABC'[lab.selected.indexOf(row.dataset.date)] || '＋';
      $('[data-action=sample]').textContent = '驗證 sample.jwe';
      play('tick');
      remember();
      return;
    }
    case 'decrypt-again':
      lab.rows = [];
      lab.info = '';
      lab.order = '';
      lab.sample = false;
      show('bench');
      return;
    case 'sample':
    case 'unseal':
    case 'seal':
      busy = true;
      try {
        await runBench(g, id);
        play('tick');
        if (id === 'sample') {
          b.textContent = '✓　R-03 READY';
          notice('試印單驗證通過。現在可以解開 queue.jwe。');
          remember();
        } else show(id === 'unseal' ? 'bench' : 'press');
      } catch (err) {
        notice(err.message || '這次操作沒有完成。');
      } finally {
        busy = false;
      }
      return;
    case 'point':
    case 'undo':
    case 'empty': {
      const ids = orderOf(lab);
      if (id === 'undo') ids.pop();
      if (id === 'empty') ids.length = 0;
      if (id === 'point') {
        if (ids.includes(b.dataset.row)) {
          notice('這一筆已經接過了。可以直接修改上面的順序。');
          return;
        }
        ids.push(b.dataset.row);
      }
      notice('');
      lab.order = ids.join(' ');
      $('#order').value = lab.order;
      refreshOrder();
      play('tick');
      return;
    }
  }
}
