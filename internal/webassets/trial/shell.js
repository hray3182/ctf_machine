(() => {
  'use strict';
  const $ = (selector, el = document) => el.querySelector(selector);
  const $$ = (selector, el = document) => Array.from(el.querySelectorAll(selector));
  const desk = document.body;
  const terminal = $('#terminal');
  const viewport = window.visualViewport;
  function resizeTerminal() {
    if (!viewport || !terminal.open) return;
    const keyboard = viewport.height < innerHeight * 0.8 && viewport.scale <= 1;
    terminal.classList.toggle('with-keyboard', keyboard);
    terminal.style.setProperty('--visible-height', Math.round(viewport.height) + 'px');
    terminal.style.setProperty('--visible-top', Math.round(viewport.offsetTop) + 'px');
    screen.scrollTop = screen.scrollHeight;
  }
  const screen = $('#screen');
  const input = $('#command');
  const notes = $('#evidence');
  const jobs = $$('#press-batches span').map(el => ({
    id: el.dataset.id,
    date: el.dataset.date,
    strips: el.dataset.reels.split('|'),
  }));
  const find = id => jobs.find(job => job.id === id);
  const testPaper = $('[data-test-proof]').textContent.trim();
  for (const sample of $$('[data-test-proof]'))
    sample.textContent = testPaper
      .split(' ')
      .map(group => group.split('').join('  '))
      .join('\n');
  const key = 'corner.desk.terminal';
  let state;
  try {
    state = JSON.parse(localStorage.getItem(key));
  } catch {
    /* optional working copy */
  }
  const visited = new Set(Array.isArray(state?.visited) ? state.visited : []);
  let active = find(state?.tray);
  let printed = /^([A-Z0-9]{3} ){5}[A-Z0-9]{3}$/.test(state?.printed) ? state.printed : '';
  let history = Array.isArray(state?.history)
    ? state.history.filter(line => typeof line === 'string').slice(-40)
    : [];
  let lines = Array.isArray(state?.output)
    ? state.output.filter(entry => Array.isArray(entry) && typeof entry[0] === 'string').slice(-90)
    : [];
  let cursor = history.length;
  let pending = '';
  const save = () => {
    try {
      localStorage.setItem(
        key,
        JSON.stringify({ visited: [...visited], tray: active?.id, printed, history, output: lines })
      );
    } catch {
      /* the terminal also works in memory */
    }
  };
  function reveal() {
    for (const node of $$('[data-found]')) node.hidden = !visited.has(node.dataset.found);
    $('.nothing-found').hidden = !!$('[data-found]:not([hidden])');
    for (const button of $$('[data-object]'))
      button.classList.toggle('visited', visited.has(button.dataset.object));
    desk.dataset.power = visited.has('tower') ? 'on' : 'off';
  }
  function update() {
    $('#command-line label span').textContent = active ? ':' + active.id : '';
    $('[data-fill-flag]').disabled = !printed;
    $('[data-history]').disabled = !history.length;
    screen.scrollTop = screen.scrollHeight;
  }
  function output(text, kind = 'body') {
    const el = document.createElement('pre');
    el.className = kind;
    el.textContent = text;
    screen.append(el);
  }
  function print(text, kind) {
    lines.push([text, kind]);
    output(text, kind);
    while (lines.length > 90) {
      lines.shift();
      screen.firstElementChild?.remove();
    }
  }
  const error = text => print(text, 'mistake');
  const list = () => print('批次     列印時間\n' + jobs.map(j => j.id.padEnd(9) + j.date).join('\n'));
  function load(job) {
    if (!job) return error('找不到這卷紙帶。用 ls 查看批次，再輸入 load 和批次編號。');
    active = job;
    printed = '';
    print('已裝上 ' + job.id + '   ' + job.date, 'succeed');
    print(
      '     1  2  3  4  5  6\n   ───────────────────\n' +
        job.strips.map((strip, i) => 'ABC'[i] + '    ' + strip.split('').join('  ')).join('\n')
    );
  }
  function guide() {
    print('weave A1+ B1+ C1+', 'sample');
    print(
      '上面是格式範例。三個參數依序控制左、中、右欄。\nA、B、C 各用一次，數字是第一格的位置。\n+ 往後走，6 接 1。- 往前走，1 接 6。\n每行印三個字，印完六行就停。'
    );
  }
  function weave(params) {
    if (!active) return error('紙帶槽是空的。先輸入 load TEST 裝上測試紙帶。');
    if (params.length !== 3 || params.some(p => !/^[ABC][1-6][+-]$/.test(p))) {
      error('有三個讀頭，每個都要指定紙帶、起點和方向。輸入 help weave 可以看範例。');
      return;
    }
    if (new Set(params.map(p => p[0])).size !== 3) return error('有兩個讀頭放在同一卷上。A、B、C 各用一次。');
    const columns = params.map(p => ({
      reel: active.strips['ABC'.indexOf(p[0])],
      start: Number(p[1]) - 1,
      step: p[2] === '+' ? 1 : -1,
    }));
    const rows = Array.from({ length: 6 }, (_, i) =>
      columns.map(c => c.reel[(c.start + c.step * i + 6) % 6]).join('')
    );
    printed = rows.join(' ');
    print(
      '┌─ ' +
        active.id +
        ' ──────────┐\n' +
        rows
          .map((row, i) => '│ ' + String(i + 1).padStart(2, '0') + '   ' + row.split('').join('  ') + '   │')
          .join('\n') +
        '\n└────────────────┘',
      'strip'
    );
    print(printed, 'printed');
  }
  const commands = ['help', 'ls', 'load', 'weave', 'cat', 'clear', 'exit'];
  function help() {
    print(
      'ls            列出批次和印製時間\nload TEST     裝上測試紙帶\nload 編號     換成指定批次\nhelp weave    查看讀頭的裝法\nweave …       印出六行索引\nclear         清除畫面\nexit          回到書桌'
    );
  }
  function execute(text) {
    const line = text.normalize('NFKC').replace(/[−–]/g, '-').trim();
    if (!line) return;
    const [name, ...args] = line.toUpperCase().split(/\s+/);
    const cmd = name.toLowerCase();
    const valid = commands.includes(cmd) || cmd === 'list';
    if (valid && history.at(-1) !== line) history = [...history, line].slice(-40);
    cursor = history.length;
    pending = '';
    if (valid) print('press' + (active ? ':' + active.id : '') + ' $ ' + line, 'entered');
    // This interpreter has no system commands or file access.
    switch (cmd) {
      case 'ls':
      case 'list':
        list();
        break;
      case 'cat':
        if (args[0] === 'JOBS.TSV') list();
        else if (['MANUAL', 'MANUAL.TXT'].includes(args[0])) guide();
        else error('這台紙帶機只有 jobs.tsv 和 manual.txt。');
        break;
      case 'help':
        args[0] === 'WEAVE' ? guide() : help();
        break;
      case 'load':
        load(args.length === 1 ? find(args[0]) : undefined);
        break;
      case 'weave':
        weave(args);
        break;
      case 'clear':
        screen.replaceChildren();
        lines = [];
        break;
      case 'exit':
        terminal.close();
        break;
      default:
        error('紙帶機不認得這道指令。輸入 help 可以查看指令清單。');
    }
    update();
    save();
  }
  $('#command-line').addEventListener('submit', e => {
    e.preventDefault();
    const line = input.value;
    input.value = '';
    execute(line);
    if (terminal.open) input.focus({ preventScroll: true });
  });
  for (const [value, kind] of lines) output(value, kind);
  function recall(step) {
    if (cursor === history.length) pending = input.value;
    cursor = Math.max(0, Math.min(history.length, cursor + step));
    input.value = history[cursor] ?? pending;
    input.setSelectionRange(input.value.length, input.value.length);
  }
  input.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      recall(e.key === 'ArrowUp' ? -1 : 1);
    }
    if (e.key === 'Tab' && !e.shiftKey && input.value.trim()) {
      const value = input.value.toLowerCase();
      const options = [...commands, ...jobs.map(j => 'load ' + j.id), 'help weave'];
      const possible = options.filter(s => s.toLowerCase().startsWith(value));
      if (possible.length === 1 && possible[0].toLowerCase() !== value) {
        e.preventDefault();
        input.value = possible[0];
      }
    }
  });
  $('[data-history]').addEventListener('click', () => {
    recall(-1);
    input.focus();
  });
  $('[data-show-help]').addEventListener('click', () => {
    execute('help');
    input.focus();
  });
  $('[data-fill-flag]').addEventListener('click', () => {
    if (!printed) return;
    $('#flag-input').value = printed;
    $('#flag-msg').textContent = '';
    $('#submit').showModal();
    $('#flag-input').focus();
  });
  $('[data-popup="hints"]').addEventListener('click', () => $('#hints').showModal());
  function showNotes(open) {
    notes.hidden = !open;
    $('.open-notes').setAttribute('aria-expanded', String(open));
    $('.open-notes').textContent = open ? '收起筆記' : '看筆記';
    if (open && matchMedia('(max-width:720px)').matches) $('[data-hide-notes]').focus();
    update();
  }
  $('.open-notes').addEventListener('click', () => showNotes(notes.hidden));
  $('[data-hide-notes]').addEventListener('click', () => showNotes(false));
  const camera = focus => window.dispatchEvent(new CustomEvent('corner:focus', { detail: focus }));
  function inspect(object) {
    if (
      desk.classList.contains('moving') ||
      !['monitor', 'tower', 'printer', 'sample', 'note', 'cup', 'photos'].includes(object)
    )
      return;
    if ($('#items').open) $('#items').close();
    if ($('dialog[open]')) return;
    if (object === 'monitor' && visited.has('tower')) object = 'tower';
    const booting = object === 'tower' && !visited.has('tower');
    const dialog = object === 'tower' ? terminal : document.getElementById(object);
    visited.add(object);
    reveal();
    if (booting || (dialog === terminal && !lines.length)) {
      print('CORNER  /  R-03    紙帶機已就緒', 'succeed');
      print('抽屜裡有六批紙帶，桌上留了一張試印單。先找出當天用的批次，再照試印單把三個讀頭裝回去。');
      print('輸入 ls 查看批次。輸入 help 查看所有指令。', 'sample');
    }
    save();
    desk.classList.add('moving');
    camera(object);
    const motion = desk.dataset.scene === 'ready' && !matchMedia('(prefers-reduced-motion:reduce)').matches;
    setTimeout(
      () => {
        desk.classList.remove('moving');
        if ($('dialog[open]')) {
          camera('back');
          return;
        }
        dialog.addEventListener(
          'close',
          () => {
            camera('back');
          },
          { once: true }
        );
        dialog.showModal();
        if (dialog === terminal) {
          resizeTerminal();
          update();
          if (matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true });
        }
      },
      motion ? (booting ? 680 : 310) : 0
    );
  }
  window.addEventListener('corner:inspect', e => inspect(e.detail));
  for (const button of $$('[data-object]'))
    button.addEventListener('click', () => inspect(button.dataset.object));
  // The fallback shots share the same horizontal framing. A player can
  // still click the physical objects instead of aiming for a small marker.
  const study = $('#study');
  const stillObjects = [
    ['cup', -0.051, -0.044, 0.063, 0.072],
    ['note', -0.055, -0.026, 0.018, 0.036],
    ['sample', -0.081, -0.052, 0.065, 0.041],
    ['printer', -0.153, -0.018, 0.022, 0.079],
    ['photos', -0.083, -0.103, 0.054, 0.025],
    ['tower', -0.135, -0.13, 0.105, 0.144],
    ['monitor', -0.317, -0.18, 0.037, 0.03],
  ];
  function stillObject(event) {
    const span = $('.markers').getBoundingClientRect().width;
    for (const [name, left, top, right, bottom] of stillObjects) {
      const anchor = name === 'monitor' ? 'note' : name;
      const rect = $('.spot[data-object="' + anchor + '"]').getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / span;
      const y = (event.clientY - rect.top - rect.height / 2) / span;
      if (x > left && x < right && y > top && y < bottom) return name;
    }
  }
  study.addEventListener('click', e => {
    if (desk.dataset.scene === 'still' && e.target === study) inspect(stillObject(e));
  });
  study.addEventListener('pointermove', e => {
    if (desk.dataset.scene === 'still' && e.pointerType === 'mouse')
      study.style.cursor = stillObject(e) ? 'pointer' : '';
  });
  $('.toggle-spots').addEventListener('click', e => {
    const shown = desk.classList.toggle('no-marks') === false;
    e.currentTarget.textContent = shown ? '隱藏標記' : '顯示標記';
    e.currentTarget.setAttribute('aria-pressed', String(shown));
  });
  $('.reset-view').addEventListener('click', () => camera('reset'));
  viewport?.addEventListener('resize', resizeTerminal);
  viewport?.addEventListener('scroll', resizeTerminal);
  // A missing WebGL driver must not make the rest of the game inaccessible.
  window.addEventListener('load', () => {
    if (desk.dataset.scene === 'loading') desk.dataset.scene = 'still';
  });
  reveal();
  update();
})();
