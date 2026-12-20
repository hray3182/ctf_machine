import { clues, memo } from './props.js';
import { places, stampLetters } from './town.js';
import { pins } from './film.js';

export const $ = selector => document.querySelector(selector);
export const esc = value =>
  String(value).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
export const date = value => value.slice(0, 2) + ' / ' + value.slice(2);
export const hour = (a, b, t) => {
  const minutes = clock => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3));
  const n = Math.round(minutes(a) + (minutes(b) - minutes(a)) * t);
  return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
};
export function icon(id) {
  const paths = {
    x: 'M5 5l14 14M5 19L19 5',
    left: 'M20 12H4m7-7-7 7 7 7',
    right: 'M4 12h16m-7-7 7 7-7 7',
    up: 'M12 20V4m-7 7 7-7 7 7',
    down: 'M12 4v16m-7-7 7 7 7-7',
    sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
    mute: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6',
    menu: 'M4 6h16M4 12h16M4 18h16',
    flip: 'M10 3v18L3 7zM14 3v18l7-14z',
    turn: 'M20 9a8 8 0 1 0 0 6M20 3v6h-6',
    search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0M15 15l6 6',
    phone: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 18h4',
    book: 'M12 6q-5-3-10-2v15q6-1 10 2 4-3 10-2V4q-5-1-10 2v15',
    save: 'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',
    tick: 'M3 12l6 6L21 5',
  };
  return `<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[id]}"/></svg>`;
}
export const btn = (action, label, cls = 'alt', other = '') =>
  `<button class="${cls}" data-action="${action}" ${other}>${label}</button>`;
export const next = (id, label, other = '') => btn(id, label + icon('right'), 'primary', other);
export const close = (id = 'desk', label = '放回桌上') =>
  btn(id, icon('x'), 'round', `aria-label="${label}" title="${label}"`);
export const stepHeader = (k, title, exit) =>
  `<div class="bar"><div><small>${k}</small><h2>${title}</h2></div>${close(exit)}</div>`;
export const tip = text => `<p class="tip">${text}</p>`;
const labels = {
  phone: '手機',
  book: '立體書',
  tower: '主機',
  printer: '印表機',
  cup: '咖啡杯',
  photos: '佈告欄',
  note: '便條紙',
};
export function targets(g) {
  const { view } = g;
  if (view === 'desk')
    return Object.entries(labels)
      .map(
        ([key, name]) =>
          `<button data-item="${key}" data-spot="${key}" class="object ${key === objective(g)[1] ? 'lead' : ''}" aria-label="${name}"><b></b><span>${name}</span></button>`
      )
      .join('');
  if (view === 'book' || view === 'align') {
    const cells = pins(g.film);
    return places
      .map((name, i) => {
        const index = i + 1,
          marked = g.pawn === index,
          pin = view === 'align' ? cells.indexOf(index) : -1;
        const letter = pin >= 0 ? stampLetters[pin] : '';
        return `<button class="cell ${marked ? 'selected' : ''}" data-spot="${index}" data-item="${index}" data-pin="${pin}" aria-label="${letter}${name}" aria-pressed="${marked}">${letter ? '<b>' + letter + '</b>' : ''}${name}</button>`;
      })
      .join('');
  }
  if (view === 'window')
    return `<button class="cell window" data-spot="lit" data-action="draft">推開窗戶</button>`;
  if (['reverse', 'compare', 'end'].includes(view))
    return `<span class="cell halo" data-spot="point">阿哲　·　家</span>`;
  return '';
}
export function objective(g) {
  switch (g.page.stage) {
    case 'read':
      return g.seen
        ? ['阿哲回訊息的時候，人在哪裡？', 'book', '攤開立體書']
        : ['要補完最後一頁，先看看阿哲的手機。', 'phone', '讀訊息'];
    case 'find':
      return g.found.length === clues.length
        ? ['三張票根都還沒填日期。', 'tower', '看主機']
        : ['找齊印這一頁要用的票根。'];
    case 'press':
      return ['印表機還在等列印檔。', 'tower', '看列印佇列'];
    case 'align':
      return ['透明片印好了。把它套回九月二十五日那頁。', 'book', '攤開立體書'];
    case 'window':
      return ['紙屋裡亮了一盞燈。', 'book', '看看那扇窗'];
    case 'thread':
      return ['拉頁上還缺兩句話。', 'phone', '翻舊訊息'];
    case 'pull':
      return ['拉頁裝好了。', 'book', '試拉看看'];
    case 'reverse':
      return ['書轉過來了。', 'book', '接著看'];
    case 'compare':
      return ['小芸後來有沒有提過這件事？', 'book', '翻後來的私訊'];
    default:
      return ['最後一頁完成了。', 'book', '翻到最後一頁'];
  }
}
export function tray(g) {
  const [task, action, label] = objective(g);
  const control = action
    ? next(action, label)
    : `<span class="count" aria-label="已找到 ${g.found.length} 張票根">${g.found.length} / ${clues.length}</span>`;
  const archive = g.step === 'find' ? btn('search', icon('phone') + '翻舊訊息', 'under') : '';
  return `<div class="objective"><span>${task}</span>${control}</div>
    <div class="shortcuts">${archive}${btn('objects', '桌上物件', 'under')}${document.body.dataset.scene !== 'still' ? btn('reset', '重設視角', 'under') : ''}</div>`;
}

export function dialogue(
  day,
  { other = false, choices = [], selectable = false, limit = Infinity, match = '' } = {}
) {
  const rows = day.lines.slice(0, limit);
  return `<div class="conversation"><time class="date">2023 / ${date(day.date)}</time>${rows
    .map((m, i) => {
      const right = m.who === (other ? '小芸' : '阿哲');
      const index = choices.indexOf(m.id);
      const first = m.who !== rows[i - 1]?.who || m.time !== rows[i - 1]?.time;
      const el = selectable ? 'button' : 'div';
      return `<${el} class="line ${right ? 'from-me' : 'from-them'} ${first ? 'first' : ''} ${index >= 0 ? 'chosen' : ''} ${match && m.text?.includes(match) ? 'matched' : ''}" data-id="${m.id}" ${selectable ? 'data-action="choose" aria-pressed="' + (index >= 0) + '"' : ''}>
      <span class="sender">${m.who}</span>${m.image ? btn('image', `<img loading="lazy" src="/photos/${esc(m.image)}" alt="${esc(m.alt)}">`, 'photo', `data-photo="${esc(m.image)}"`) : `<span class="words">${esc(m.text)}</span>`}
      <time>${m.time}</time>${selectable ? '<i>' + (index >= 0 ? index + 1 : '') + '</i>' : ''}
    </${el}>`;
    })
    .join('')}</div>`;
}

export function ticketLabel(g, clue) {
  return g.found.includes(clue.id) ? clue.quote : '尚未找到';
}

export function records(g, compact = false) {
  return `<div class="records ${compact ? 'compact' : ''}">${clues
    .map((c, i) => {
      const found = g.found.includes(c.id);
      const stamp = found && g.proof.dates ? '<code>' + date(g.proof.dates[i]) + '</code>' : '';
      const row = `<b style="--ink:${c.ink}">${c.letter}</b><span>${esc(ticketLabel(g, c))}</span>${stamp}`;
      if (!found) return `<div class="record missing">${row}</div>`;
      if (g.printed || c.id === g.view) return `<div class="record">${row}</div>`;
      return btn(c.id, row, 'record');
    })
    .join('')}</div>`;
}

export function searchHits(page, query) {
  const q = query.trim();
  const matching =
    page.days?.flatMap(day =>
      day.lines.filter(m => m.text?.includes(q) || m.alt?.includes(q)).map(m => ({ m, day }))
    ) || [];
  if (q && matching.length === 0) return tip('找不到這幾個字。試試看只打兩三個字。');
  if (q)
    return matching
      .map(({ m, day }) =>
        btn(
          'match',
          `<code>${date(day.date)}　${m.time}</code><span>${m.who}　${esc(m.text || m.alt)}</span>`,
          'result',
          `data-date="${day.date}" data-line="${m.id}"`
        )
      )
      .join('');
  return (page.days || [])
    .map(day =>
      btn(
        'match',
        `<code>${date(day.date)}</code><span>${esc(day.lines[0].text)}</span>`,
        'result',
        `data-date="${day.date}"`
      )
    )
    .join('');
}

export function phone(g) {
  const { page } = g;
  if (g.searching && page.days) {
    return (
      stepHeader('阿哲的手機', '小芸') +
      `<div class="search">
    <label>${icon('search')}<input id="search" type="search" placeholder="搜尋私訊" maxlength="48" aria-label="搜尋私訊" value="${esc(g.query)}" autocomplete="off"></label>
    ${records(g, true)}</div><div id="hits" class="scroll">${searchHits(page, g.query)}</div>
    <footer>${btn('latest', '9 月 25 日')}${next(g.printed ? 'book' : 'tower', g.printed ? '回立體書' : '用主機列印')}</footer>`
    );
  }
  const day = page.days?.find(x => x.date === g.day) || page.start;
  const old = day !== page.start;
  return (
    stepHeader('阿哲的手機', '小芸') +
    `<div class="scroll messages">${dialogue(day, { match: old ? g.query : '' })}</div>
  <footer>${page.days ? btn('search', icon('search') + ' 翻舊訊息') : ''}
  ${old && !g.printed ? next('tower', '用主機列印') : next('book', '攤開立體書')}</footer>`
  );
}
export function clueView(g) {
  const clue = clues.find(c => c.id === g.view);
  if (g.view === 'note')
    return (
      stepHeader('螢幕右下角', '便條紙') +
      `<div class="scroll prose">
    <div class="memo"><strong>${memo[0]}</strong><p>${memo.slice(1).join('<br>')}</p></div>${records(g)}</div>
    <footer>${btn('desk', '回書桌')}${next('tower', '看主機')}</footer>`
    );
  if (clue.id === 'cup' && !g.lifted)
    return (
      stepHeader('書桌右邊', '咖啡杯') +
      `<div class="scroll prose"><p>咖啡都涼了，杯子還是滿的。</p></div><footer>${next('lift', '把杯子拿起來')}</footer>`
    );
  return (
    stepHeader('R – 03　/　' + clue.title, '票根 ' + clue.letter) +
    `<div class="scroll prose">
    <div class="ticket" style="--ink:${clue.ink}"><small>Ｃ Ｏ Ｒ Ｎ Ｅ Ｒ　 /　 ${clue.letter}</small>
    <strong>${clue.quote}</strong><span>${clue.who}　　月　　　日</span></div>
    ${records(g)}
    </div><footer>${btn('desk', '回書桌')}${g.page.stage === 'read' ? next('phone', '看手機') : next('search', '翻舊訊息')}</footer>`
  );
}
