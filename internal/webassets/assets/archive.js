(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const thread = $('.thread');
  const workspace = $('.workspace');
  const select = $('#days');
  const form = $('#message-search');
  const search = $('#message-search input');
  const rows = $$('.message');
  const days = Array.from(select.options, o => Number(o.dataset.start));
  const challenge = document.documentElement.dataset.edition === 'challenge';
  const bookmark = challenge ? 'corner.press.read' : 'storyctf.read.v1';
  const mobile = matchMedia('(max-width:760px)');
  const logButtons = $$('.record-row[data-jump]');
  let marked;
  let lastTop = 0;
  let index = 0;
  let matches = [];
  let timer;
  const normalize = s => {
    const text = s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
    return challenge ? text.replace(/(\d)\/(?=\d)/g, '$1-') : text;
  };
  if (challenge) search.placeholder = '訊息或日期時間，例如 08/15 20:31';
  const searchable = rows.map(row => normalize([
    row.dataset.time, row.querySelector('img')?.alt || '',
    row.querySelector('.words, .call, .share, .unsent')?.textContent || ''
  ].join(' ')));

  function visibleMessage() {
    const top = thread.getBoundingClientRect().top;
    let low = 0, high = rows.length;
    while (low < high) {
      const m = (low + high) >> 1;
      if (rows[m].getBoundingClientRect().bottom < top + 4) low = m + 1;
      else high = m;
    }
    return Math.min(low,rows.length - 1);
  }
  function savePosition() {
    if (!thread.clientHeight) return;
    const windowBox = thread.getBoundingClientRect();
    const target = marked?.getBoundingClientRect();
    const highlight = !!target && marked.dataset.day === select.value &&
      target.bottom > windowBox.top && target.top < windowBox.bottom;
    const first = highlight ? rows.indexOf(marked) : visibleMessage();
    const delta = Math.round(windowBox.top - rows[first].getBoundingClientRect().top);
    try { localStorage.setItem(bookmark, JSON.stringify({first, delta, highlight})); } catch { /* optional */ }
  }
  function view(name) {
    if (name !== 'thread' && thread.clientHeight) {
      lastTop = thread.scrollTop;
      savePosition();
    }
    workspace.dataset.view = name;
    $$('.view-tabs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === name)));
    if (mobile.matches && name === 'thread') thread.scrollTop = lastTop;
  }
  function mark(row) {
    marked?.classList.remove('marked');
    row?.classList.add('marked');
    marked = row;
  }
  function jump(n, highlight = true, delta = null) {
    if (!rows[n]) return;
    if (workspace.dataset.view !== 'thread' && (!challenge || mobile.matches)) view('thread');
    const row = rows[n];
    const offset = row.getBoundingClientRect().top - thread.getBoundingClientRect().top;
    thread.scrollTop += offset + (delta ?? (highlight ? -thread.clientHeight * .37 : 0));
    mark(highlight ? row : null);
    select.value = row.dataset.day;
    lastTop = thread.scrollTop;
  }
  $$('.view-tabs button').forEach(b => b.addEventListener('click', () => view(b.dataset.view)));
  $$('[data-open-slips]').forEach(b => b.addEventListener('click', () => view('slips')));
  if (challenge) {
    view(mobile.matches ? 'thread' : 'slips');
    mobile.addEventListener('change', () => {
      if (!mobile.matches && workspace.dataset.view === 'thread') view('slips');
    });
  }
  $$('[data-jump]').forEach(b => b.addEventListener('click', () => {
    const target = b.dataset.jump;
    logButtons.forEach(el => el.classList.toggle('selected', el === b));
    if (target === 'last') {
      if (mobile.matches || !challenge) view('thread');
      mark(null);
      thread.scrollTop = thread.scrollHeight;
      lastTop = thread.scrollTop;
      select.value = rows.at(-1).dataset.day;
    } else jump(Number(target), !!b.dataset.at);
  }));
  $$('[data-log-end]').forEach(b => b.addEventListener('click', () => {
    view('log');
    $('.timeline').scrollTop = $('.timeline').scrollHeight;
    const next = $('[data-unlock="3"]');
    if (!next) {
      $('[data-open-slips]')?.focus({preventScroll:true});
      return;
    }
    (next.hidden ? $('.final-flag button') : next).focus({preventScroll:true});
  }));
  select.addEventListener('change', () => jump(days[select.selectedIndex], false));
  thread.addEventListener('scroll', () => {
    if (!thread.clientHeight) return;
    // A jump can leave a few messages from the previous day above its target.
    // Keep the selected date until the reader scrolls away.
    if (thread.scrollTop !== lastTop) {
      lastTop = thread.scrollTop;
      const first = visibleMessage();
      const nearHeader = days.find(i => i > first && i <= first + 2 && rows[i].getBoundingClientRect().top < thread.getBoundingClientRect().top + 72);
      select.value = rows[nearHeader ?? first].dataset.day;
    }
    clearTimeout(timer);
    timer = setTimeout(savePosition, 200);
  }, {passive:true});
  window.addEventListener('pagehide', () => { clearTimeout(timer); savePosition(); });

  function toggleSearch(open) {
    form.hidden = !open;
    $('[data-find]').setAttribute('aria-expanded',String(open));
    if (open) search.focus();
    else {
      mark(null);
      search.value = '';
      matches = [];
      $('#message-search output').textContent = '';
      $('[data-find]').focus();
    }
  }
  function hit(step) {
    const output = $('#message-search output');
    if (matches.length) {
      index = (index + step + matches.length) % matches.length;
      jump(matches[index]);
      output.textContent = `${index + 1} / ${matches.length}`;
    } else {
      mark(null);
      output.textContent = search.value.trim() ? '找不到' : '';
    }
  }
  $('[data-find]').addEventListener('click', () => toggleSearch(form.hidden));
  $('.close-search').addEventListener('click', () => toggleSearch(false));
  form.addEventListener('submit', ev => { ev.preventDefault(); hit(1); });
  $('#message-search .prev').addEventListener('click', () => hit(-1));
  form.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { ev.preventDefault(); toggleSearch(false); }
    if (ev.key === 'Enter' && ev.shiftKey) { ev.preventDefault(); hit(-1); }
  });
  search.addEventListener('input', () => {
    const query = normalize(search.value);
    matches = [];
    if (query) searchable.forEach((text, i) => { if (text.includes(query)) matches.push(i); });
    index = 0;
    hit(0);
  });
  function fragment() {
    const day = location.hash.match(/^#day-(\d{4})$/);
    const msg = location.hash.match(/^#m-(\d+)$/);
    if (day && rows.some(row => row.dataset.day === day[1])) {
      jump(rows.findIndex(row => row.dataset.day === day[1]), false);
      return true;
    }
    if (msg && rows[Number(msg[1])]) { jump(Number(msg[1])); return true; }
    return false;
  }
  window.addEventListener('hashchange', fragment);
  if (!fragment()) {
    try {
      const pos = JSON.parse(localStorage.getItem(bookmark));
      if (pos && rows[pos.first] && Number.isFinite(pos.delta)) jump(pos.first, !!pos.highlight, pos.delta);
    } catch { /* start at the beginning */ }
  }
})();
