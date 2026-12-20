(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const save = (key, value) => {
    try {
      localStorage.setItem('corner.desk.' + key, value);
    } catch {
      /* local notes are optional */
    }
  };
  const load = key => {
    try {
      return localStorage.getItem('corner.desk.' + key) || '';
    } catch {
      return '';
    }
  };
  for (const field of $$('[data-note]')) {
    field.value = load(field.dataset.note);
    field.addEventListener('input', () => save(field.dataset.note, field.value));
  }
  function download(name, lines) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(
      new Blob(['\ufeff' + lines.join('\r\n') + '\r\n'], { type: 'text/plain;charset=utf-8' })
    );
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
  }
  if ($('.rev-list')) {
    const records = $$('.proof');
    let record, line, pos, undo;
    function draw() {
      $('.edit-left').textContent = line.slice(0, pos);
      $('.edit-right').textContent = line.slice(pos);
      $('#cursor-status').textContent = '游標左側 ' + pos + ' 格　／　右側 ' + (line.length - pos) + ' 格';
      $('[data-edit="undo"]').disabled = !undo.length;
      for (const button of $$('.type-buttons button:not([data-edit="undo"])')) {
        button.disabled = ['home', 'left', 'bs'].includes(button.dataset.edit) ? pos === 0 : pos === line.length;
      }
      save('pad-' + record.dataset.id, JSON.stringify({ line, pos }));
    }
    function reset() {
      line = $('.before code', record).textContent;
      pos = 0;
      undo = [];
      draw();
    }
    function open(recordToShow) {
      record = recordToShow;
      records.forEach(r => {
        r.hidden = r !== record;
      });
      for (const btn of $$('[data-rev]'))
        btn.setAttribute('aria-pressed', String(btn.dataset.rev === record.dataset.id));
      save('current-rev', record.dataset.id);
      try {
        const state = JSON.parse(load('pad-' + record.dataset.id));
        if (
          typeof state?.line === 'string' &&
          state.line.length <= 16 &&
          Number.isInteger(state.pos) &&
          state.pos >= 0 &&
          state.pos <= state.line.length
        ) {
          line = state.line;
          pos = state.pos;
          undo = [];
          draw();
          return;
        }
      } catch {
        /* reset an invalid working copy */
      }
      reset();
    }
    function edit(action) {
      if (action === 'undo') {
        if (!undo.length) return;
        [line, pos] = undo.pop();
      } else {
        undo.push([line, pos]);
        if (action === 'home') pos = 0;
        if (action === 'end') pos = line.length;
        if (action === 'left') pos--;
        if (action === 'right') pos++;
        if (action === 'bs') pos--;
        if (action === 'bs' || action === 'del') line = line.slice(0, pos) + line.slice(pos + 1);
      }
      draw();
    }
    for (const button of $$('[data-edit]')) button.addEventListener('click', () => edit(button.dataset.edit));
    $('.play-line').addEventListener('keydown', e => {
      const action =
        (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z'
          ? 'undo'
          : {
              Home: 'home',
              End: 'end',
              ArrowLeft: 'left',
              ArrowRight: 'right',
              Backspace: 'bs',
              Delete: 'del',
            }[e.key];
      if (!action) return;
      e.preventDefault();
      if (!$('[data-edit="' + action + '"]').disabled) edit(action);
    });
    for (const button of $$('[data-rev]'))
      button.addEventListener('click', () => open($('#proof-' + button.dataset.rev)));
    $('[data-reset-line]').addEventListener('click', reset);
    open(records.find(r => r.dataset.id === load('current-rev')) || records[0]);
    $('[data-download="revisions"]').addEventListener('click', () => {
      const lines = [
        '角落  /  WordPress  /  附件修訂紀錄',
        '原始字串的游標在最左邊。BS 刪左邊的字，DEL 刪右邊的字。',
      ];
      for (const r of records)
        lines.push(
          '',
          '[' + r.dataset.id + '] ' + r.dataset.date + ' ' + $('h2', r).firstChild.textContent,
          '修改前  ' + $('.before code', r).textContent,
          '發表時  ' + $('.after code', r).textContent,
          '按鍵    ' +
            $$('kbd', r)
              .map(k => k.textContent)
              .join(' ')
        );
      download('corner-revisions.txt', lines);
    });
  }
  if ($('.slip-book')) {
    const cards = $$('.receipt');
    function selectCard(card) {
      cards.forEach(el => {
        el.hidden = el !== card;
      });
      $$('[data-slip]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.slip === card.dataset.serial))
      );
      save('slip', card.dataset.serial);
    }
    $$('[data-slip]').forEach(b => b.addEventListener('click', () => selectCard($('#slip-' + b.dataset.slip))));
    selectCard(cards.find(c => c.dataset.serial === load('slip')) || cards[0]);
    for (const cell of $$('[data-cell]')) {
      const paper = cell.closest('.receipt');
      const id = paper.dataset.serial;
      const mark = $('[data-slip="' + id + '"] span');
      const key = 'cell-' + id;
      function choose(active) {
        $$('[data-cell]', paper).forEach(b => b.setAttribute('aria-pressed', String(b === active)));
        mark.textContent = active?.dataset.cell || '··';
        save(key, active?.dataset.cell || '');
      }
      if (load(key) === cell.dataset.cell) choose(cell);
      cell.addEventListener('click', () => choose(cell.getAttribute('aria-pressed') === 'true' ? null : cell));
    }
    $('[data-download="slips"]').addEventListener('click', () => {
      const lines = [
        '角落 / 收件回條',
        '校時測試  ' + $('.sync-strip').innerText.replace(/\s+/g, ' '),
        ...$$('.slip-guide p').map(p => p.textContent),
        '',
        '票號\t印出時間\t' + Array.from({ length: 12 }, (_, i) => String(i).padStart(2, '0')).join('\t'),
      ];
      for (const card of cards)
        lines.push(
          [
            card.dataset.serial,
            $('time', card).textContent,
            ...$$('[data-cell]', card).map(b => b.dataset.cell),
          ].join('\t')
        );
      lines.push('', '部署紀錄');
      for (const item of $$('.record-row'))
        lines.push(
          $('time', item).textContent +
            '\t' +
            $('.log-event', item).firstChild.textContent +
            '\t' +
            ($('.log-event small', item)?.textContent || '')
        );
      download('corner-receipts.txt', lines);
    });
  }
})();
