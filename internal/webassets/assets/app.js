(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const root = document.documentElement;
  const page = root.dataset.page;
  const challenge = root.dataset.edition === 'challenge';
  const saveKey = challenge ? 'corner.press.progress' : 'storyctf.progress.v1';
  const bookmark = challenge ? 'corner.press.read' : 'storyctf.read.v1';
  const chapterNames = $$('.chapter-copy strong').map(el => el.textContent);
  const archiveOpen = (state, count) => challenge ? count >= 2 : !!state.preview || count === 3;
  const read = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const write = (key, value) => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      return true;
    } catch { return false; }
  };
  let toastTimer;
  function toast(message) {
    const el = $('.notification');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
  }
  function openDialog(name) {
    const dialog = document.getElementById(name);
    if (!(dialog instanceof HTMLDialogElement)) return;
    const previous = $('dialog[open]');
    if (previous && previous !== dialog) previous.close();
    if (!dialog.open) dialog.showModal();
    if (name === 'submit') $('#flag-input').focus();
  }
  $$('[data-dialog]').forEach(el => el.addEventListener('click', () => openDialog(el.dataset.dialog)));
  $$('[data-close]').forEach(el => el.addEventListener('click', () => el.closest('dialog').close()));
  $$('dialog').forEach(el => el.addEventListener('click', event => {
    if (event.target !== el) return;
    const b = el.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom || el.id === 'lightbox') el.close();
  }));
  const errorText = {
    wrong_flag: challenge ? '這組編號對不上。你可以回去核對順序，剛才填的內容會留著。' : '這段 Flag 對不上，請檢查大小寫和括號。',
    empty_flag: '請先貼上 Flag。',
    bad_progress: '讀不到存檔。請重新匯入，或在「遊戲進度」重置。',
    bad_request: '格式不對，請檢查輸入的內容。',
    validator_unavailable: '驗證服務暫時沒回應。進度還在，請稍後再試。',
    incomplete: '請先驗證三段 Flag。',
    wrong_photo: '首頁用的是小芸八月傳的那張。再看看 8 月 17 日的訊息。',
  };
  async function post(url, body) {
    let data;
    try {
      const res = await fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      data = await res.json();
    } catch {
      throw new Error('連不上遊戲。確認程式還在執行，再試一次。');
    }
    if (data.reason === 'previous_chapter') throw new Error(`請先完成第 ${data.chapter} 章。`);
    if (!data.ok) throw new Error(errorText[data.reason] || '這次沒有存到，請再試一次。');
    return data;
  }
  function parseSave(raw) {
    try {
      const value = JSON.parse(raw);
      if (typeof value?.p === 'string' && typeof value?.s === 'string') return value;
    } catch { /* handled below */ }
    throw new Error('存檔格式不對。請貼上完整的存檔內容。');
  }
  const serverSave = root.dataset.save || '';
  // After the restore form redirects, the server has the newest save.
  let raw = serverSave || read(saveKey) || '';
  let saved;
  let state = { events: [] };
  let busy = false;
  function apply(data) {
    saved = data.progress;
    state = data.state;
    raw = state.events.length ? JSON.stringify(saved) : '';
    const value = raw || null;
    if (value !== read(saveKey) && !write(saveKey, value)) toast('瀏覽器無法儲存進度，離開前請匯出存檔。');
    if (!archiveOpen(state,data.completed)) write(bookmark, null);
    render();
  }
  function render() {
    const solved = new Set(state.events.map(e => e.c));
    let completed = 0;
    while (solved.has(completed + 1)) completed++;
    $$('[data-count]').forEach(el => {
      el.textContent = completed;
      el.parentElement.setAttribute('aria-label', '還原進度 ' + completed + ' / 3');
    });
    $$('[data-verify-flag]').forEach(btn => {
      if (solved.has(Number(btn.dataset.num))) {
        btn.textContent = '已驗證 ✓';
        btn.disabled = true;
      }
    });
    $$('[data-unlock]').forEach(el => { el.hidden = completed < Number(el.dataset.unlock); });
    const list = $('#progress-events');
    if (!list) return;
    list.replaceChildren();
    chapterNames.forEach((name, i) => {
      const event = state.events.find(e => e.c === i + 1);
      const li = document.createElement('li');
      li.append(`0${i + 1}　${name}`);
      const value = document.createElement(event ? 'time' : 'small');
      value.textContent = event ? new Date(event.t).toLocaleString('zh-TW', {month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}) : '未完成';
      li.append(value);
      list.append(li);
    });
    if (state.restored) {
      const li = document.createElement('li');
      li.textContent = '首頁已還原';
      list.append(li);
    }
    $('#undo').disabled = !state.events.length;
    $('#export').disabled = $('#download').disabled = !state.events.length;
    if (!$('#blob').value) $('#blob').value = raw;
  }
  function reload(message, url = '/') {
    try { sessionStorage.setItem('storyctf.notice', message); } catch { /* optional */ }
    location.replace(url);
  }
  const ready = (async () => {
    render();
    if (!raw) return;
    try {
      saved = parseSave(raw);
      if (raw === serverSave) {
        const payload = saved.p.replace(/-/g, '+').replace(/_/g, '/');
        apply({ progress: saved, state: JSON.parse(atob(payload)), completed: Number(root.dataset.completed) });
        return;
      }
      const previous = raw;
      const data = await post('/api/progress/import', { progress: saved });
      if (read(saveKey) !== previous) return;
      apply(data);
      if (data.completed !== Number(root.dataset.completed) || !!data.state.restored !== (root.dataset.restored === 'true') ||
          archiveOpen(data.state, data.completed) !== (root.dataset.archive === 'true')) {
        if (navigator.cookieEnabled && !sessionStorage.getItem('storyctf.resync')) {
          sessionStorage.setItem('storyctf.resync', '1');
          location.reload();
        } else toast('請允許這個網站使用 Cookie，再重新整理。');
      }
    } catch (err) {
      if ($('#progress-msg')) $('#progress-msg').textContent = err.message;
      toast(err.message);
    }
  })();
  try {
    if (raw === serverSave || !raw) sessionStorage.removeItem('storyctf.resync');
    const notice = sessionStorage.getItem('storyctf.notice');
    if (notice) toast(notice);
    sessionStorage.removeItem('storyctf.notice');
  } catch { /* optional */ }
  if ((page === 'portal' || page === 'uploads') && location.hash) {
    openDialog(location.hash.slice(1));
    history.replaceState(null, '', location.pathname);
  }
  function syncTab() {
    const local = read(saveKey) || '';
    if (!busy && local !== raw) location.replace(page === 'archive' ? '/internal' : location.href);
  }
  window.addEventListener('pageshow', event => { if (event.persisted) syncTab(); });
  window.addEventListener('storage', event => { if (event.key === saveKey) syncTab(); });

  async function submitFlag(value, button, message) {
    if (busy) return;
    busy = true;
    button.disabled = true;
    message.textContent = '驗證中…';
    try {
      await ready;
      if (raw && !saved) throw new Error(errorText.bad_progress);
      const previous = state.events.length;
      const data = await post('/api/flag', { flag: value.trim(), progress: saved || null });
      if (challenge && previous === data.state.events.length) {
        message.textContent = '第 ' + data.chapter + ' 章已經解開了。請填下一組編號。';
        button.disabled = false;
        return;
      }
      apply(data);
      const text = `第 ${data.chapter} 章已完成。`;
      if (challenge) location.replace('/?won=' + data.chapter + '#solved');
      else if (page === 'portal') reload(text);
      else {
        message.textContent = text;
        $('[data-unlock="' + data.chapter + '"]')?.scrollIntoView({block:'nearest'});
      }
    } catch (err) {
      message.textContent = err.message;
      button.disabled = false;
    } finally { busy = false; }
  }
  $('#flag-form')?.addEventListener('submit', ev => {
    ev.preventDefault();
    submitFlag($('#flag-input').value, $('button[type="submit"]', ev.currentTarget), $('#flag-msg'));
  });
  $$('[data-verify-flag]').forEach(button => button.addEventListener('click', () => {
    submitFlag(button.dataset.verifyFlag, button, button.parentElement.querySelector('.verify-result'));
  }));
  $('#restore-form')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const button = $('button[type="submit"]', ev.currentTarget);
    const photo = new FormData(ev.currentTarget).get('photo');
    if (busy) return;
    busy = true;
    button.disabled = true;
    try {
      await ready;
      apply(await post('/api/progress/restore', { photo, progress: saved }));
      location.assign('/ending');
    } catch (err) {
      $('#restore-msg').textContent = err.message;
      button.disabled = false;
    } finally { busy = false; }
  });
  async function progressAction(action) {
    if (busy) return;
    const msg = $('#progress-msg');
    busy = true;
    try {
      await ready;
      let body = {};
      if (action === 'undo') body.progress = saved;
      if (action === 'import') body.progress = parseSave($('#blob').value.trim());
      const ask = {reset:challenge ? '要清除通關進度、所有筆記和終端機紀錄嗎？' : '要清除進度並登出後台嗎？', undo:'要回到上一步嗎？', import:'要用這份存檔取代目前的進度嗎？'};
      if ((action !== 'import' || state.events.length) && !window.confirm(ask[action])) return;
      const data = await post('/api/progress/' + action, body);
      apply(data);
      if (challenge && action === 'reset') {
        try {
          Object.keys(localStorage).filter(k => k.startsWith('corner.desk.')).forEach(k => write(k,null));
        } catch { /* optional */ }
      }
      if (action !== 'undo') write(bookmark, null);
      reload({reset:'已重置，可以重新開始。',undo:'已回溯一步。',import:'已匯入存檔。'}[action]);
    } catch (err) { msg.textContent = err.message; }
    finally { busy = false; }
  }
  ['undo','reset','import'].forEach(id => $('#' + id)?.addEventListener('click', () => progressAction(id)));
  async function copy(text, element) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      if (element.select) { element.focus(); element.select(); }
      else { const range = document.createRange(); range.selectNodeContents(element); window.getSelection().removeAllRanges(); window.getSelection().addRange(range); }
      return false;
    }
  }
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const source = document.getElementById(btn.dataset.copy);
    const text = await copy(source.textContent, source) ? '已複製金鑰。' : '已選取金鑰，請手動複製。';
    if ($('#copy-result')) $('#copy-result').textContent = text;
    else toast(text);
  }));
  $('#export')?.addEventListener('click', async () => {
    const text = $('#blob');
    text.value = raw;
    $('#progress-msg').textContent = await copy(raw, text) ? '已複製存檔。' : '已選取存檔，請手動複製。';
  });
  $('#download')?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([raw], {type:'application/json'}));
    link.download = challenge ? 'corner-challenge.json' : 'corner-save.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
  });
  $('#pick')?.addEventListener('click', () => $('#import-file').click());
  $('#import-file')?.addEventListener('change', async ev => {
    const file = ev.target.files[0];
    if (!file) return;
    ev.target.value = '';
    if (file.size > 65536) { $('#progress-msg').textContent = '檔案太大，請選取遊戲匯出的 JSON。'; return; }
    try { $('#blob').value = await file.text(); $('#progress-msg').textContent = '檔案已讀取。按「匯入」套用。'; }
    catch { $('#progress-msg').textContent = '讀取失敗，請重新選檔。'; }
  });
  $('[data-reveal]')?.addEventListener('click', ev => {
    const input = $('#user_pass');
    input.type = input.type === 'password' ? 'text' : 'password';
    ev.currentTarget.title = input.type === 'password' ? '顯示密碼' : '隱藏密碼';
    ev.currentTarget.setAttribute('aria-label', ev.currentTarget.title);
  });
  if (page === 'site') {
    const search = $('#post-search');
    const articles = $$('.entry').map(entry => ({
      entry,
      excerpt: $('.excerpt', entry),
      original: $('.excerpt', entry).textContent,
      header: entry.textContent.toLowerCase(),
      paragraphs: $$('p, h2', $('template', entry).content).map(p => p.textContent),
    }));
    function filter() {
      const query = search.value.trim().toLowerCase();
      let count = 0;
      for (const item of articles) {
        const paragraph = query && item.paragraphs.find(p => p.toLowerCase().includes(query));
        item.entry.hidden = !paragraph && !item.header.includes(query);
        if (item.entry.hidden) continue;
        count++;
        item.excerpt.textContent = item.original;
        if (paragraph) {
          const start = paragraph.toLowerCase().indexOf(query);
          const end = start + query.length;
          const mark = document.createElement('mark');
          mark.textContent = paragraph.slice(start, end);
          item.excerpt.replaceChildren(paragraph.slice(0,start), mark, paragraph.slice(end));
        }
      }
      $('.sidebar').classList.toggle('filtering', !!query);
      $('.no-match').hidden = count > 0;
      $('#results-title').textContent = query ? '搜尋結果（' + count + ' 篇）' : '最近的文章';
    }
    search.addEventListener('input', filter);
    window.addEventListener('pageshow', filter);
  }
  if (page === 'drafts') {
    const select = $('#draft-nav');
    const drafts = $$('.draft');
    const links = $$('.draft-index a');
    select.addEventListener('change', () => {
      location.hash = select.value;
      document.getElementById(select.value).scrollIntoView();
    });
    function showCurrentDraft() {
      const top = select.offsetHeight ? select.getBoundingClientRect().bottom + 24 : 74;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const current = atEnd ? drafts.length - 1 : Math.max(0, drafts.filter(d => d.getBoundingClientRect().top <= top).length - 1);
      if (links[current].hasAttribute('aria-current')) return;
      for (const link of links) link.removeAttribute('aria-current');
      links[current].setAttribute('aria-current', 'location');
      select.selectedIndex = current;
    }
    window.addEventListener('scroll', showCurrentDraft, {passive:true});
    window.addEventListener('pageshow', showCurrentDraft);
  }
})();
