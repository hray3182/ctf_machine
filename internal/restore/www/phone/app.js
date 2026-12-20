'use strict';
(async () => {
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
  const records = await fetch('/archive.json').then((r) => r.json());
  const pictures = { 'wall.webp': '/assets/cover.webp' };
  for (const m of records) if (m.img) pictures[m.img] = '/photos/' + m.img;
  const send = (type, data = {}) => parent.postMessage({ type, ...data }, location.origin);
  const site = (type, data = {}) => $('#small').contentWindow.postMessage({ type, ...data }, location.origin);
  let currentSite,
    opened = false;
  const doc = document.documentElement;
  function wallpaper(prop, name) {
    doc.style.setProperty(prop, `url("${pictures[name]}")`);
  }
  wallpaper('--background', 'wall.webp');
  wallpaper('--wall', '0828-cat.webp');
  wallpaper('--avatar', '0822-flowers.webp');

  const esc = (x) =>
    String(x ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const symbols = {
    coffee:
      'M3 10h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 11h1.5a3 3 0 0 1 0 6h-2M7 7c-3-2 2-3 0-5m5 5c-3-2 2-3 0-5',
    airplane: 'M10 4a2 2 0 0 1 4 0v5l8 5v2l-8-2v5l2 2v1l-4-1-4 1v-1l2-2v-5l-8 2v-2l8-5z',
    right: 'm9 5 7 7-7 7',
    left: 'm15 5-7 7 7 7',
    up: 'm5 15 7-7 7 7',
    down: 'm5 9 7 7 7-7',
    more: 'm9 5 7 7-7 7',
    x: 'm5 5 14 14M19 5 5 19',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 5.5 5 5',
    key: 'M12 16v-2m-7-4h14v11H5zM8 10V7a4 4 0 1 1 8 0v3',
    calendar:
      'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M8 14h.2m3.8 0h.2m3.8 0h.2M8 17.5h.2m3.8 0h.2',
    play: 'M6 3.75Q6 2 8 3.25L20 11q1.5 1 0 2L8 20.75Q6 22 6 20z',
    pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
    next: 'M4 4v16l12-8zM19 4v16',
    prev: 'M20 4v16l-12-8zM5 4v16',
    loop: 'M4 11a8 8 0 1 1 2 7M4 4v7h7',
    chat: 'M3.2 20.5 4.6 16A9 8.2 0 1 1 21 11.2a9 8.2 0 0 1-12.6 7.6zM8 10h8M8 14h5',
    album:
      'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 14 5-5 5 5m-2-2 5-6 5 6M10 8a1.3 1.3 0 1 1-2.6 0A1.3 1.3 0 1 1 10 8Z',
    calls:
      'M6 2.7 9.5 8 7 10.6a18 18 0 0 0 6.4 6.4l2.6-2.5 5.3 3.5a5.5 5.5 0 0 1-5.7 3.5C9 19.3 4.7 15 2.5 8.4A5.5 5.5 0 0 1 6 2.7Z',
    video: 'M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2M16 10l6-4v12l-6-4',
    web: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM8 16l2-6 6-2-2 6z',
    desktop: 'M4 4h16a2 2 0 0 1 2 2v10H2V6a2 2 0 0 1 2-2M12 16v4M7 20h10',
    mobile:
      'M7.5 2h9A1.5 1.5 0 0 1 18 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5v-17A1.5 1.5 0 0 1 7.5 2M11 18.5h2',
    home: 'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
    list: 'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
    expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    shrink: 'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
    sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
    silent: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
    zoom: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 5.5 5 5M8 10.5h5m-2.5-2.5v5',
    send: 'M6 18 18 6M6 6h12v12',
    recv: 'M18 6 6 18M6 6v12h12',
    check: 'm4 12 5 5 11-11',
  };
  const icon = (name) =>
    `<svg class="i" viewBox="0 0 24 24" width="22" height="22" fill="${['play', 'pause', 'airplane'].includes(name) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${symbols[name]}"/></svg>`;
  const ctrl = (act, sym, label, extra = '') =>
    `<button class="icon" data-act="${act}" aria-label="${label}" title="${label}" ${extra}>${icon(sym)}</button>`;
  $$('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  const thread = $('#thread'),
    overlay = $('#overlay'),
    device = $('.device'),
    clock = $('#clock'),
    chip = $('#dateChip');
  const pad = (n) => String(n).padStart(2, '0');
  const wd = (n) => '日一二三四五六'[n];
  const parts = (m) => [Number(m.at.slice(5, 7)), Number(m.at.slice(8, 10))];
  const daylabel = (id, long = false) => {
    const m = +id.slice(0, 2),
      d = +id.slice(2),
      day = wd(new Date(2023, m - 1, d).getDay());
    return `${m} 月 ${d} 日${long ? ' 星期' : ' 週'}${day}`;
  };
  const mmdd = (m) => m.at.slice(5, 10).replace('-', '/');
  const stamp = (m) => m.at.slice(11);
  const minutes = (m) => +m.at.slice(11, 13) * 60 + +m.at.slice(14);
  const sender = (m) => (m.from === 'me' ? '阿哲' : '小芸');
  const callName = (m) =>
    m.call === 'video' ? '視訊通話' : m.call === 'missed' ? '未接的語音通話' : '語音通話';
  const nameOf = (m) =>
    m.text ||
    (m.img
      ? '相片 · ' + m.alt
      : m.call
        ? callName(m) + (m.dur ? '　' + m.dur : '')
        : m.post
          ? m.post.who + ' · ' + m.post.title + ' ' + m.post.excerpt
          : (m.from === 'me' ? '你' : '小芸') + '收回了一則訊息');
  const days = new Map();
  records.forEach((m, id) => {
    m.id = id;
    m.date = mmdd(m).replace('/', '');
    if (!days.has(m.date)) days.set(m.date, []);
    days.get(m.date).push(m);
  });
  const keys = [...days.keys()],
    photos = records.filter((m) => m.img);
  const apps = { chat: '私訊', album: '相簿', calls: '通話', web: '瀏覽器' };
  const PASSCODE = '0404';
  const unlockKey = 'corner.phone.unlocked.v1';
  let unlocked = false;
  try {
    unlocked = localStorage.getItem(unlockKey) === '1';
  } catch {}
  let pin = '';
  let pendingShow = null;
  let active = unlocked ? 'chat' : 'lock',
    previous = 'chat',
    current = '0815',
    sheet = '',
    focusBefore,
    scrollTick = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tab = (name, cls = '') =>
    `<button class="${cls}" data-act="app" data-name="${name}"><span>${icon(name)}</span>${apps[name]}</button>`;
  $('#dock').innerHTML = Object.keys(apps)
    .map((s) => tab(s))
    .join('');
  $('#home').innerHTML =
    `<div class="home-top"><div><p>阿哲的手機</p><span>11 月 12 日　星期日</span></div>${ctrl('lock', 'key', '鎖定螢幕')}</div>
 <div class="launchers">${Object.keys(apps)
   .map((k) => tab(k, 'launcher'))
   .join('')}</div>`;
  function renderLock(err = '') {
    if (unlocked) {
      $('#locked').innerHTML =
        `<button data-act="unlock" id="unlock">${icon('key')}<span>11 月 12 日 星期日</span><strong>23:59</strong><small>${icon('up')}輕觸或往上滑動</small></button>`;
      return;
    }
    const dots = Array.from({ length: 4 }, (_, i) => `<i class="${i < pin.length ? 'on' : ''}"></i>`).join('');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '清除', '0', '⌫'];
    $('#locked').innerHTML = `<div class="passcode">
      <div class="lock-clock">${icon('key')}<span>11 月 12 日 星期日</span><strong>23:59</strong></div>
      <p class="pin-msg${err ? ' bad' : ''}">${esc(err || '輸入 4 位數密碼')}</p>
      <div class="pin-dots${err ? ' shake' : ''}">${dots}</div>
      <div class="pin-pad">${keys
        .map((k) => {
          if (k === '清除') return `<button type="button" class="fn" data-act="pin-clear">清除</button>`;
          if (k === '⌫') return `<button type="button" class="fn" data-act="pin-del" aria-label="退格">⌫</button>`;
          return `<button type="button" data-act="pin" data-key="${k}">${k}</button>`;
        })
        .join('')}</div>
    </div>`;
  }
  renderLock();
  function pressDigit(d) {
    if (unlocked || pin.length >= 4) return;
    pin += d;
    if (pin.length < 4) {
      renderLock();
      return;
    }
    if (pin === PASSCODE) {
      unlocked = true;
      pin = '';
      try {
        localStorage.setItem(unlockKey, '1');
      } catch {}
      renderContent();
      renderLock();
      if (pendingShow) {
        const next = pendingShow;
        pendingShow = null;
        applyShow(next);
      } else {
        setActive(previous === 'lock' ? 'chat' : previous);
        start();
      }
      return;
    }
    pin = '';
    renderLock('密碼不正確');
  }
  function setActive(next) {
    const before = active;
    if (sheet) hideSheet();
    if (active !== 'lock') previous = active;
    active = next;
    const hidden = next === 'home' || next === 'lock';
    device.dataset.mode = next;
    $('#home').hidden = next !== 'home';
    $('#locked').hidden = next !== 'lock';
    $('#apps').hidden = $('#dock').hidden = hidden;
    $$('.scene').forEach((s) => (s.hidden = s.dataset.app !== next));
    $$('#dock button').forEach((b) =>
      b.setAttribute('aria-current', b.dataset.name === next ? 'page' : 'false'),
    );
    const g = $('#gesture'),
      p = $('#switch');
    g.title = next === 'lock' ? '解鎖' : next === 'home' ? '回到上一個 App' : '主畫面';
    g.setAttribute('aria-label', g.title);
    p.title = next === 'lock' ? '解鎖' : '鎖定螢幕';
    p.setAttribute('aria-label', p.title);
    if (next === 'chat') refreshDate();
    if (before !== next && !reduced.matches) {
      const scene = $('[data-app="' + next + '"]') || $(next === 'lock' ? '#locked' : '#home');
      scene.animate?.(
        [
          { opacity: 0.55, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 148, easing: 'ease-out' },
      );
    }
  }
  let remembered = 'chat';
  function goHome() {
    if (active === 'lock') {
      if (unlocked) unlock();
      return;
    }
    if (active === 'home') setActive(remembered);
    else {
      remembered = active;
      setActive('home');
    }
  }
  function unlock() {
    if (!unlocked) return;
    setActive(previous === 'lock' ? 'home' : previous);
  }
  function bubble(m, prev, next, playing = false) {
    const same = (q) => q && !q.unsent && !m.unsent && q.from === m.from && q.at === m.at;
    const first = !same(prev),
      last = !same(next);
    const attr = playing ? '' : ` id="msg${m.id}"`;
    if (m.unsent)
      return `<div class="entry unsent"${attr} aria-label="${stamp(m)} ${nameOf(m)}">${nameOf(m)}<time>${stamp(m)}</time></div>`;
    let body;
    if (m.img) {
      body = `<button class="photo-thumb" data-act="photo" data-id="${m.id}" aria-label="放大相片，${esc(m.alt)}"><img width="210" height="280" src="${pictures[m.img]}" loading="lazy" alt="${esc(m.alt)}"></button>`;
    } else if (m.call) {
      body = `<div class="talk call-bubble ${m.call}"><span>${icon(m.call === 'video' ? 'video' : 'calls')}</span><div>${callName(m)}${m.dur ? `<small>${esc(m.dur)}</small>` : ''}</div></div>`;
    } else if (m.post) {
      const post = m.post;
      body = `<div class="talk shared"><small>${esc(post.who)} 的貼文</small><b>${esc(post.title)}</b><p>${esc(post.excerpt)}</p>${post.who === '關係筆記' ? '<button class="readshare" data-act="shared">閱讀轉貼文章' + icon('right') + '</button>' : ''}</div>`;
    } else {
      body = `<div class="talk" dir="auto">${esc(m.text)}</div>`;
    }
    return `<div${attr} class="entry ${m.from} ${first ? 'first' : ''} ${last ? 'last' : ''} ${m.react ? 'reacted' : ''}" title="${sender(m)}　${mmdd(m)} ${stamp(m)}">
    <span class="sr">${sender(m)}　${m.at}</span>
    ${m.from === 'her' && first ? '<span class="avatar mini" aria-hidden="true"></span>' : ''}
    <div class="bubble">${body}${m.react ? `<span class="reaction">${esc(m.react)}</span>` : ''}</div>
    <div class="timing">${m.seen ? '<small>已讀</small>' : ''}${last || playing ? `<time>${stamp(m)}</time>` : ''}</div>
  </div>`;
  }
  let dayNodes = [],
    entryNodes = [],
    contentRendered = false;
  let readingPlace;
  function preserveReadingPlace(force) {
    if (!contentRendered || !entryNodes.length) return;
    const size = thread.clientWidth + ':' + thread.clientHeight;
    if (!force && readingPlace && size !== readingPlace.size) {
      const a = readingPlace;
      thread.scrollTop = a.bottom
        ? thread.scrollHeight
        : a.row.offsetTop - Math.min(a.space, thread.clientHeight * 0.3);
    }
    let left = 0,
      right = entryNodes.length - 1;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (entryNodes[mid].offsetTop < thread.scrollTop - 2) left = mid + 1;
      else right = mid;
    }
    const row = entryNodes[left];
    readingPlace = {
      row,
      space: row.offsetTop - thread.scrollTop,
      size,
      bottom: thread.scrollTop + thread.clientHeight >= thread.scrollHeight - 3,
    };
  }
  const message = (id) => $('#msg' + id);
  let focused = -1;
  function refreshDate(force = false) {
    if (!contentRendered || active !== 'chat' || thread.clientHeight < 1) return;
    preserveReadingPlace(force === true);
    const start = thread.scrollTop + 16;
    let idx = 0;
    for (let i = 1; i < dayNodes.length; i++) {
      if (dayNodes[i].offsetTop > start) break;
      idx = i;
    }
    const d = keys[idx];
    if (!chip.textContent || current !== d) {
      current = d;
      chip.innerHTML = daylabel(d) + icon('down');
      chip.setAttribute('aria-label', daylabel(d) + '，選擇日期');
    }
    $('#latest').hidden = thread.scrollTop + thread.clientHeight >= thread.scrollHeight - 110;
  }
  thread.addEventListener(
    'scroll',
    () => {
      if (!scrollTick)
        scrollTick = requestAnimationFrame(() => {
          refreshDate();
          scrollTick = 0;
        });
    },
    { passive: true },
  );
  function jump(id, anchor = 'center', flash = true) {
    if (!records[id]) return;
    if (sheet) hideSheet();
    if (active !== 'chat') setActive('chat');
    const row = message(id);
    const y = anchor === 'first' ? 7 : Math.max(12, (thread.clientHeight - row.offsetHeight) * 0.39);
    const first = message(days.get(records[id].date)[0].id);
    thread.scrollTop = Math.max(row.offsetTop - y, first.offsetTop - 6);
    refreshDate(true);
    if (focused >= 0) message(focused).classList.remove('marked');
    focused = id;
    if (flash) {
      row.classList.remove('marked');
      void row.offsetWidth;
      row.classList.add('marked');
    }
  }
  function enterDay(id) {
    clearFind();
    jump(days.get(id)[0].id, 'first', false);
  }
  function sheetView(key, title, html, full = false) {
    if (!sheet) focusBefore = document.activeElement;
    sheet = key;
    fitKeyboard();
    overlay.className = 'overlay ' + key + (full ? ' full' : '');
    overlay.setAttribute('aria-label', title);
    overlay.innerHTML = html;
    overlay.hidden = false;
    overlay.scrollTop = 0;
    $$('#apps,#gestureArea,#dock,#home,#locked').forEach((el) => (el.inert = true));
    overlay.focus({ preventScroll: true });
  }
  function hideSheet() {
    if (!sheet) return;
    if (replay) destroyReplay();
    sheet = '';
    fitKeyboard();
    overlay.hidden = true;
    overlay.replaceChildren();
    $$('#apps,#gestureArea,#dock,#home,#locked').forEach((el) => (el.inert = false));
    if (focusBefore?.isConnected) focusBefore.focus({ preventScroll: true });
  }
  function bar(title, after = '') {
    return `<header class="sheet-head">${ctrl('back', 'left', '返回')}<h2>${title}</h2>${after || '<span></span>'}</header>`;
  }
  let month = 8;
  function dates() {
    month = +current.slice(0, 2);
    sheetView(
      'dates',
      '依日期查看',
      bar('依日期查看') +
        `<div class="scroll calendar-wrap"><div id="calendar"></div>
 <div class="calendar-keys"><span></span>有私訊的日子</div>
 <div class="calendar-ends"><button data-act="oldest">最早的訊息</button><button data-act="newest">最新的訊息</button></div></div>`,
    );
    renderCalendar();
  }
  function renderCalendar() {
    const first = new Date(2023, month - 1, 1).getDay(),
      last = new Date(2023, month, 0).getDate();
    const cell = (d) => {
      const id = pad(month) + pad(d);
      if (!days.has(id)) return `<span class="blank">${d}</span>`;
      return `<button class="daycell ${current === id ? 'selected' : ''}" data-act="day" data-key="${id}" aria-label="${month} 月 ${d} 日">${d}</button>`;
    };
    $('#calendar').innerHTML =
      `<div class="month-nav">${ctrl('prevmonth', 'left', '上個月', month === 7 ? 'disabled' : '')}<h3>2023 年 ${month} 月</h3>${ctrl('nextmonth', 'right', '下個月', month === 11 ? 'disabled' : '')}</div>
 <div class="month-strip">${[7, 8, 9, 10, 11].map((n) => `<button data-act="month" data-month="${n}" aria-pressed="${n === month}">${n} 月</button>`).join('')}</div>
 <div class="grid-dates">${[...'日一二三四五六'].map((n) => `<b>${n}</b>`).join('')}${'<span></span>'.repeat(first)}${Array.from({ length: last }, (_, n) => cell(n + 1)).join('')}</div>`;
  }
  const seenText = (m) =>
    [nameOf(m), m.at, sender(m), m.seen ? '已讀' : '', m.react || ''].join(' ').toLocaleLowerCase();
  const words = records.map(seenText);
  let hits = [],
    choices = [],
    query = '',
    selectedQuery = '',
    hitAt = -1,
    resultTop = 0;
  function clearFind() {
    $('#findbar').hidden = true;
    if (focused >= 0) message(focused).classList.remove('marked');
    hitAt = -1;
  }
  function find(reset = true, initial = '') {
    if (reset) query = initial;
    else query = selectedQuery;
    sheetView(
      'search',
      '搜尋私訊',
      `<div class="search-box"><label>${icon('search')}<input id="query" type="search" aria-label="搜尋私訊" placeholder="訊息、日期或時間" value="${esc(query)}" autocomplete="off" autocorrect="off" maxlength="90" enterkeyhint="search"></label><button data-act="back">取消</button></div>
 <div id="matches" class="scroll"></div>`,
    );
    const q = $('#query');
    q.oninput = () => {
      query = q.value;
      renderHits();
    };
    q.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        renderHits();
        if (choices.length) chooseHit(0);
      }
    };
    renderHits();
    $('#matches').scrollTop = reset ? 0 : resultTop;
    if (reset && !initial) q.focus({ preventScroll: true });
  }
  function highlight(text, token) {
    const n = text.toLocaleLowerCase().indexOf(token.toLocaleLowerCase());
    return n < 0
      ? esc(text)
      : esc(text.slice(0, n)) +
          '<mark>' +
          esc(text.slice(n, n + token.length)) +
          '</mark>' +
          esc(text.slice(n + token.length));
  }
  function renderHits() {
    const list = $('#matches'),
      phrase = query.trim();
    if (!phrase) {
      choices = [];
      list.innerHTML = `<div class="search-default"><h3>搜尋對話</h3>
   <p>輸入關鍵字、日期或時間，例如 7/29 19:02。</p><div>${['相片', '通話', '轉貼', '已讀', '收回'].map((t) => `<button data-act="quick" data-term="${t}">${t}</button>`).join('')}</div>
   <button class="date-btn" data-act="dates">${icon('calendar')}依日期查看${icon('right')}</button></div>`;
      return;
    }
    const q = phrase.toLocaleLowerCase().replaceAll('：', ':');
    const date = q.match(/^(?:2023[./-])?(\d{1,2})[./月-](\d{1,2})日?(?:\s+|$)/);
    const dateKey = date ? pad(+date[1]) + pad(+date[2]) : /^(?:0[789]|1[01])[0-3]\d$/.test(q) ? q : '';
    let term = (date ? q.slice(date[0].length) : dateKey ? '' : q).trim();
    if (/^\d:\d\d$/.test(term)) term = '0' + term;
    const found = records.filter(
      (m, i) => (!dateKey || m.date === dateKey) && (term === '轉貼' ? !!m.post : words[i].includes(term)),
    );
    choices = found.map((m) => m.id);
    list.innerHTML =
      `<p class="hitCount" role="status">${found.length ? '找到 ' + found.length + ' 則訊息' : '找不到符合的訊息。'}</p>` +
      found
        .map(
          (m, i) => `<button class="hit" data-act="hit" data-index="${i}">
 <span><b>${sender(m)}</b><time>${mmdd(m)}　${stamp(m)}</time></span><p>${highlight(nameOf(m), term || phrase)}</p></button>`,
        )
        .join('');
  }
  function chooseHit(idx) {
    if (sheet === 'search') {
      resultTop = $('#matches').scrollTop;
      hits = choices;
      selectedQuery = query;
    }
    if (idx < 0 || idx >= hits.length) return;
    hitAt = idx;
    $('#findbar').hidden = false;
    $('#counter').textContent = idx + 1 + ' / ' + hits.length;
    $('[data-act="earlier"]').disabled = idx === 0;
    $('[data-act="later"]').disabled = idx === hits.length - 1;
    jump(hits[idx]);
  }
  const thumb = (m) =>
    `<button data-act="photo" data-id="${m.id}" aria-label="${esc(m.alt)}"><img alt="${esc(m.alt)}" src="${pictures[m.img]}" loading="lazy" width="125" height="125"></button>`;
  const calls = records.filter((m) => m.call).reverse();
  function renderContent() {
    if (contentRendered) return;
    contentRendered = true;
    thread.innerHTML = [...days.entries()]
      .map(
        ([id, list]) => `<section class="chat-day" data-date="${id}">
<div class="stamp"><span>${daylabel(id)}</span></div>${list.map((m, i, a) => bubble(m, a[i - 1], a[i + 1])).join('')}</section>`,
      )
      .join('');
    dayNodes = $$('.chat-day', thread);
    entryNodes = $$('.entry', thread);
    $('#album').innerHTML = [11, 10, 9, 8, 7]
      .map(
        (month) =>
          `<h3>${month} 月</h3><div class="tiles">${photos
            .filter((m) => parts(m)[0] === month)
            .reverse()
            .map(thumb)
            .join('')}</div>`,
      )
      .join('');
    $('#calls').innerHTML = calls
      .map(
        (m) => `<button class="call-row ${m.call}" data-act="context" data-id="${m.id}">
 <span class="avatar"></span><span><b>小芸</b><small>${icon(m.from === 'me' ? 'send' : 'recv')}${callName(m)}</small></span>
 <span class="call-at"><time>${mmdd(m)}　${stamp(m)}</time><small>${esc(m.dur)}</small></span>${icon('right')}</button>`,
      )
      .join('');
  }
  function profile() {
    sheetView(
      'profile',
      '小芸',
      bar('聯絡人') +
        `<div class="scroll contact"><span class="avatar"></span><h2>小芸</h2>
 <div class="tiles">${photos.slice(-3).reverse().map(thumb).join('')}</div>
 <button data-act="app" data-name="album">${icon('album')}相片<small>${photos.length}</small>${icon('right')}</button>
 <button data-act="app" data-name="calls">${icon('calls')}通話紀錄<small>${calls.length}</small>${icon('right')}</button>
 <button data-act="oldest">${icon('chat')}第一則訊息<small>2023/07/08</small>${icon('right')}</button></div>`,
    );
  }
  let photoIndex = 0,
    magnified = false,
    beforePhoto = '',
    touches = new Map(),
    swiping = null;
  function showPhoto(idx) {
    if (idx < 0 || idx >= photos.length) return;
    if (sheet !== 'photo') beforePhoto = sheet;
    if (replay) freeze();
    photoIndex = idx;
    magnified = false;
    const m = photos[idx];
    sheetView(
      'photo',
      '相片檢視器',
      bar(`${sender(m)}<small>${mmdd(m)}　${stamp(m)}</small>`, ctrl('zoom', 'zoom', '放大相片')) +
        `
 <div id="photoView" class="photo-view"><img src="${pictures[m.img]}" alt="${esc(m.alt)}" draggable="false"></div>
 <div class="picture-steps">${ctrl('previousPhoto', 'left', '上一張', idx === 0 ? 'disabled' : '')}<span>${idx + 1} / ${photos.length}</span>${ctrl('nextPhoto', 'right', '下一張', idx === photos.length - 1 ? 'disabled' : '')}</div>
 <div class="picture-actions"><button data-act="context" data-id="${m.id}">${icon('chat')}當時的對話</button></div>`,
      true,
    );
    const p = $('#photoView');
    touches.clear();
    swiping = null;
    p.onpointerdown = (e) => {
      touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (touches.size === 1) swiping = { x: e.clientX, y: e.clientY, left: p.scrollLeft, top: p.scrollTop };
      else swiping = null;
      p.setPointerCapture(e.pointerId);
    };
    p.onpointermove = (e) => {
      if (!touches.has(e.pointerId)) return;
      touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (swiping && magnified) {
        p.scrollLeft = swiping.left + swiping.x - e.clientX;
        p.scrollTop = swiping.top + swiping.y - e.clientY;
      } else if (touches.size === 2) {
        const [a, b] = [...touches.values()],
          r = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (!p.dataset.gap) p.dataset.gap = r;
        if (r > +p.dataset.gap * 1.25 && !magnified) zoomPhoto();
        if (r < +p.dataset.gap * 0.75 && magnified) zoomPhoto();
      }
    };
    p.onpointercancel = () => {
      touches.clear();
      swiping = null;
      delete p.dataset.gap;
    };
    p.onpointerup = (e) => {
      touches.delete(e.pointerId);
      delete p.dataset.gap;
      if (!swiping) return;
      const dx = e.clientX - swiping.x,
        dy = e.clientY - swiping.y;
      swiping = null;
      if (Math.hypot(dx, dy) < 7) zoomPhoto(e);
      else if (!magnified && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy))
        showPhoto(photoIndex + (dx < 0 ? 1 : -1));
      else if (!magnified && dy > 68) back();
    };
  }
  function zoomPhoto(e) {
    const p = $('#photoView'),
      rect = $('img', p).getBoundingClientRect();
    magnified = !magnified;
    p.classList.toggle('zoom', magnified);
    if (magnified) {
      const x = e ? (e.clientX - rect.left) / rect.width : 0.5,
        y = e ? (e.clientY - rect.top) / rect.height : 0.5;
      p.scrollLeft = x * p.scrollWidth - p.clientWidth / 2;
      p.scrollTop = y * p.scrollHeight - p.clientHeight / 2;
    }
    const b = $('[data-act="zoom"]');
    b.title = magnified ? '縮小相片' : '放大相片';
    b.setAttribute('aria-label', b.title);
    b.innerHTML = icon(magnified ? 'shrink' : 'zoom');
  }
  let replay = null,
    speed = 1,
    ringing = false,
    audio = null;
  function ping(me) {
    if (!ringing || !audio) return;
    try {
      const t = audio.currentTime;
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.045, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
      const osc = audio.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(me ? 460 : 678, t);
      osc.frequency.exponentialRampToValueAtTime(me ? 345 : 824, t + 0.085);
      osc.connect(gain).connect(audio.destination);
      osc.start();
      osc.stop(t + 0.24);
    } catch {
      ringing = false;
    }
  }
  function destroyReplay() {
    clearTimeout(replay.timer);
    replay = null;
    clock.textContent = '23:59';
  }
  function freeze() {
    if (!replay) return;
    clearTimeout(replay.timer);
    replay.live = false;
    if (sheet === 'playing') updatePlayback();
  }
  function playDay(date, resume = false) {
    if (!resume) {
      refreshDate();
      date = current;
      const list = days.get(date);
      replay = { list, date, step: 0, live: true, timer: 0 };
    }
    sheetView(
      'playing',
      daylabel(date) + '的私訊重播',
      bar('小芸', ctrl('sound', ringing ? 'sound' : 'silent', ringing ? '關閉音效' : '開啟音效')) +
        `<div class="reel-heading">${daylabel(date)}<span>重播</span></div>
 <div id="reel" class="transcript scroll"></div>
 <div class="controls">
 <div class="timeline"><time id="playedTime"></time><input id="seek" type="range" min="0" max="${replay.list.length - 1}" value="${replay.step}" aria-label="播放進度"/><output id="length"></output></div>
 <div class="transport">
 <button data-act="speed" title="播放速度" aria-label="播放速度"></button>
 ${ctrl('prevStep', 'prev', '前一則') + ctrl('pause', 'pause', '暫停') + ctrl('nextStep', 'next', '下一則') + ctrl('playContext', 'chat', '回到這則訊息')}
 </div></div>`,
    );
    $('#seek').oninput = (e) => {
      const target = +e.target.value;
      freeze();
      fillReplay(target);
    };
    fillReplay(replay.step);
    if (replay.live) schedule();
  }
  const interval = (min) =>
    min >= 60 ? Math.floor(min / 60) + ' 小時' + (min % 60 ? ' ' + (min % 60) + ' 分鐘' : '') : min + ' 分鐘';
  function replayLine(i) {
    const m = replay.list[i],
      prev = replay.list[i - 1];
    const gap = i ? minutes(m) - minutes(prev) : 0;
    const passed = gap >= 5 ? `<div class="elapsed">${interval(gap)}後</div>` : '';
    return `<div class="replayed">${passed}${bubble(m, prev, null, true)}</div>`;
  }
  function fillReplay(index, advance = false) {
    const reel = $('#reel');
    replay.step = index;
    if (advance) {
      reel.insertAdjacentHTML('beforeend', replayLine(index));
      if (!reduced.matches)
        reel.lastElementChild.animate?.(
          [
            { transform: 'translateY(7px)', opacity: 0 },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 185 },
        );
    } else reel.innerHTML = Array.from({ length: index + 1 }, (_, i) => replayLine(i)).join('');
    reel.scrollTop = reel.scrollHeight;
    updatePlayback();
  }
  function updatePlayback() {
    const { step, list, live } = replay,
      m = list[step],
      done = step === list.length - 1;
    clock.textContent = $('#playedTime').textContent = stamp(m);
    $('#seek').value = step;
    $('#length').textContent = step + 1 + ' / ' + list.length;
    const b = $('[data-act="pause"]');
    b.innerHTML = icon(done ? 'loop' : live ? 'pause' : 'play');
    b.title = done ? '再播一次' : live ? '暫停' : '繼續播放';
    b.setAttribute('aria-label', b.title);
    $('[data-act="prevStep"]').disabled = step === 0;
    $('[data-act="nextStep"]').disabled = done;
    $('[data-act="speed"]').textContent = speed + '×';
    const s = $('[data-act="sound"]');
    s.innerHTML = icon(ringing ? 'sound' : 'silent');
    s.title = ringing ? '關閉音效' : '開啟音效';
    s.setAttribute('aria-label', s.title);
  }
  function schedule() {
    const { step, list } = replay;
    clearTimeout(replay.timer);
    if (step === list.length - 1) {
      freeze();
      return;
    }
    const duration = Math.min(3800, 1020 + Array.from(nameOf(list[step])).length * 83);
    const gap = minutes(list[step + 1]) - minutes(list[step]);
    replay.timer = setTimeout(
      () => {
        if (!replay || !replay.live || sheet !== 'playing') return;
        fillReplay(step + 1, true);
        ping(list[step + 1].from === 'me');
        schedule();
      },
      (duration + (gap >= 5 ? 1150 : gap > 0 ? 320 : 0)) / speed,
    );
  }
  function togglePlayback() {
    if (replay.live) freeze();
    else {
      replay.live = true;
      if (replay.step === replay.list.length - 1) fillReplay(0);
      updatePlayback();
      schedule();
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && replay) freeze();
  });
  function exact(id) {
    if (sheet) hideSheet();
    clearFind();
    jump(id);
  }
  function back() {
    if (sheet === 'photo' && beforePhoto === 'profile') {
      profile();
      return;
    }
    if (sheet === 'photo' && beforePhoto === 'playing' && replay) {
      playDay(replay.date, true);
      return;
    }
    if (sheet) {
      hideSheet();
      return;
    }
    if (!$('#findbar').hidden && active === 'chat') {
      clearFind();
      return;
    }
    if (active === 'lock') unlock();
    else if (active !== 'chat') setActive('chat');
    else goHome();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b || b.disabled) return;
    const { act, name, id, key, index, term } = b.dataset;
    switch (act) {
      case 'back':
        back();
        break;
      case 'lock':
        if (active === 'lock') unlock();
        else {
          renderLock();
          setActive('lock');
        }
        break;
      case 'unlock':
        unlock();
        break;
      case 'pin':
        pressDigit(key);
        break;
      case 'pin-del':
        if (pin) {
          pin = pin.slice(0, -1);
          renderLock();
        }
        break;
      case 'pin-clear':
        if (pin) {
          pin = '';
          renderLock();
        }
        break;
      case 'app':
        setActive(name);
        break;
      case 'home':
        goHome();
        break;
      case 'dates':
        dates();
        break;
      case 'prevmonth':
        month = Math.max(7, month - 1);
        renderCalendar();
        break;
      case 'nextmonth':
        month = Math.min(11, month + 1);
        renderCalendar();
        break;
      case 'month':
        month = +b.dataset.month;
        renderCalendar();
        break;
      case 'day':
        enterDay(key);
        break;
      case 'newest':
      case 'latest':
        exact(records.length - 1);
        break;
      case 'oldest':
        enterDay(keys[0]);
        break;
      case 'search':
        find();
        break;
      case 'quick':
        find(true, term);
        break;
      case 'hit':
        chooseHit(+index);
        break;
      case 'results':
        find(false);
        break;
      case 'earlier':
        chooseHit(hitAt - 1);
        break;
      case 'later':
        chooseHit(hitAt + 1);
        break;
      case 'done':
        clearFind();
        break;
      case 'photo':
        showPhoto(photos.findIndex((m) => m.id === +id));
        break;
      case 'previousPhoto':
        showPhoto(photoIndex - 1);
        break;
      case 'nextPhoto':
        showPhoto(photoIndex + 1);
        break;
      case 'zoom':
        zoomPhoto();
        break;
      case 'profile':
        profile();
        break;
      case 'context':
        exact(+id);
        break;
      case 'shared':
        setActive('web');
        if (currentSite?.site?.posts?.length) site('article', { slug: 'relationship-notes' });
        else send('notice', { text: '預覽站尚未還原這篇文章。' });
        break;
      case 'replay':
        playDay(current);
        break;
      case 'speed':
        speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
        updatePlayback();
        if (replay.live) schedule();
        break;
      case 'pause':
        togglePlayback();
        break;
      case 'prevStep':
      case 'nextStep':
        freeze();
        fillReplay(replay.step + (act === 'nextStep' ? 1 : -1));
        break;
      case 'playContext':
        exact(replay.list[replay.step].id);
        break;
      case 'sound':
        try {
          audio ??= new (window.AudioContext || window.webkitAudioContext)();
          audio.resume().catch(() => {
            ringing = false;
          });
          ringing = !ringing;
          ping(false);
          updatePlayback();
        } catch {
          b.disabled = true;
          b.title = '這台裝置無法播放音效';
        }
        break;
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    if (active === 'lock' && !unlocked && !sheet && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        pressDigit(e.key);
        return;
      }
      if (e.key === 'Backspace' && pin) {
        e.preventDefault();
        pin = pin.slice(0, -1);
        renderLock();
        return;
      }
    }
    if (e.key === 'Escape') {
      if (sheet || !$('#findbar').hidden) back();
      else send('phone-exit');
      e.preventDefault();
      return;
    }
    if (sheet === 'photo' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      showPhoto(photoIndex + (e.key === 'ArrowRight' ? 1 : -1));
    }
    if (e.target.matches('input,button')) return;
    if (sheet === 'playing' && e.key === ' ') {
      togglePlayback();
      e.preventDefault();
    }
  });
  let finger;
  $('.screen').addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0];
      if (e.touches.length !== 1 || sheet) {
        finger = null;
        return;
      }
      finger = { y: t.clientY, x: t.clientX, home: !!e.target.closest('#gestureArea') };
    },
    { passive: true },
  );
  $('.screen').addEventListener(
    'touchend',
    (e) => {
      if (!finger || sheet) return;
      const t = e.changedTouches[0],
        dy = t.clientY - finger.y,
        dx = t.clientX - finger.x;
      if (dy < -35 && -dy > Math.abs(dx) && (active === 'lock' || finger.home)) {
        if (e.cancelable) e.preventDefault();
        goHome();
      }
      finger = null;
    },
    { passive: false },
  );
  if (unlocked) renderContent();
  setActive(unlocked ? 'chat' : 'lock');
  if ('ResizeObserver' in window) new ResizeObserver(() => refreshDate()).observe(thread);
  const opening = days.get('0815')[0];
  const start = () => {
    if (!unlocked || !contentRendered || opened || !thread.clientHeight) return;
    opened = true;
    jump(opening.id, 'first', false);
  };
  function applyShow(data) {
    if (!data?.view) {
      start();
      return;
    }
    opened = true;
    if (data.view === 'photo') {
      setActive('album');
      showPhoto(photos.findIndex((m) => m.img === data.photo));
    } else if (data.view === 'moment') {
      setActive('chat');
      const target = records.find((m) => m.at.slice(5) === data.at && (!data.text || m.text === data.text));
      if (target) requestAnimationFrame(() => exact(target.id));
    } else if (apps[data.view]) {
      setActive(data.view);
      if (data.view === 'web') site('article', { slug: 'home', narrow: true });
      if (data.view === 'chat' && days.has(data.day)) requestAnimationFrame(() => enterDay(data.day));
    }
  }
  start();
  if ('ResizeObserver' in window) new ResizeObserver(start).observe(thread);
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin) return;
    const data = e.data;
    if (e.source === $('#small').contentWindow) {
      if (data.type === 'site-ready' && currentSite) site('sync', currentSite);
      else if (data.type === 'site-back') setActive('chat');
      else if (['inspect', 'notice', 'review'].includes(data.type))
        send(data.type, { ...data, handheld: true });
      return;
    }
    if (e.source !== parent) return;
    if (data.type === 'sync') {
      currentSite = data;
      site('sync', data);
    } else if (data.type === 'suspend') {
      if (replay) freeze();
    } else if (data.type === 'show') {
      if (!unlocked) {
        if (data.view) pendingShow = data;
        setActive('lock');
        return;
      }
      applyShow(data);
    }
  });
  send('phone-ready');
  document.fonts.ready.then(() => {
    if (active === 'chat' && focused === opening.id && current === '0815') refreshDate();
  });
  function getViewport() {
    return window.visualViewport;
  }
  function fitKeyboard() {
    const viewport = getViewport();
    const compact = matchMedia('(max-width:540px),(max-height:550px) and (max-width:960px)').matches;
    if (sheet === 'search' && compact && viewport && viewport.scale === 1) {
      doc.style.setProperty('--visible-height', viewport.height + 'px');
      doc.style.setProperty('--visible-top', viewport.offsetTop + 'px');
    } else {
      doc.style.removeProperty('--visible-height');
      doc.style.removeProperty('--visible-top');
    }
  }
  getViewport()?.addEventListener('resize', fitKeyboard);
  getViewport()?.addEventListener('scroll', fitKeyboard);
  window.addEventListener('resize', () => {
    refreshDate();
  });
})().catch((err) => {
  document.body.textContent = '讀取手機備份失敗，請重新整理。';
  console.error(err);
});
