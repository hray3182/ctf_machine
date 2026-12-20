import { $, $$, esc, icon, request } from './common.js';
import { tryit } from './tryit.js';

const help = `ls [-la] [path]             列出目錄
cd <dir>                    切換目錄
pwd                         顯示目前目錄
cat <file>                  輸出檔案內容
head / tail [-n N] <file>   輸出開頭或結尾
grep [-i] <text> <file>...  搜尋內容
find [path]                 列出底下所有檔案
sha256sum <file>            顯示 SHA-256
base64 [-d|-u] <text>       Base64 編解碼（-u 為 URL 格式）
hmac <key> <data|jwt>       計算 HMAC-SHA256 或驗證 JWT
openssl dgst -sha256 ...    相容 OpenSSL HMAC 計算
clear                       清除畫面
help                        這份說明

站台網址：${location.origin}
`;
const commands = ['cat', 'cd', 'ls', 'pwd', 'clear', 'help', 'grep', 'find', 'head', 'tail', 'sha256sum', 'base64', 'hmac', 'openssl'];

export function host(g) {
  const input = $('#cmd'),
    terminal = $('#console'),
    log = $('#lines'),
    tools = $('#shell-tools');
  let tab = 'terminal',
    cwd = '/home/owen/corner',
    history = [],
    pointer = 0,
    draft = '',
    busy = false,
    comp = null;
  const clearComp = () => {
    if (comp?.el) comp.el.remove();
    comp = null;
  };
  function renderComp() {
    if (!comp) return;
    comp.el.innerHTML = comp.matches
      .map((m, i) => `<span class="${i === comp.idx ? 'active' : ''}">${esc(m)}</span>`)
      .join('');
    scroll();
  }
  const editor = tryit();
  function scroll() {
    terminal.scrollTop = terminal.scrollHeight;
  }
  function print(value, cls = '') {
    const pre = document.createElement('pre');
    pre.textContent = value;
    pre.className = cls;
    log.append(pre);
    if (log.children.length > 160) log.firstChild.remove();
    scroll();
  }
  function show(next, focus = false) {
    tab = next;
    for (const b of $$('[data-pc]')) {
      const on = b.dataset.pc === tab;
      b.setAttribute('aria-pressed', on);
      $('#' + b.dataset.pc).hidden = !on;
    }
    if (tab !== 'terminal') return;
    if (focus || matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true });
    scroll();
  }
  const label = $('#prompt label');
  const shortDir = () =>
    cwd === '/home/owen'
      ? '~'
      : cwd.startsWith('/home/owen/')
        ? '~/' + cwd.slice('/home/owen/'.length)
        : cwd;
  const ps1 = () => `owen@corner:${shortDir()}$`;
  function prompt() {
    label.textContent = ps1();
    label.title = cwd;
    tools.innerHTML = `<span class="cwd" title="目前目錄">${esc(cwd)}</span>
      <button type="button" data-host="help">${icon('book')}說明</button>`;
  }
  async function files(dir) {
    try {
      const r = await request('shell', { cmd: 'ls ' + (dir || '.'), cwd });
      return (r.out || '').split(/\s+/).filter(Boolean);
    } catch {
      return [];
    }
  }
  async function run(s) {
    const result = await request('shell', { cmd: s, cwd });
    if (result.cwd && result.cwd !== cwd) {
      cwd = result.cwd;
      prompt();
    }
    if (result.out && result.out.startsWith('\x00clear')) log.replaceChildren();
    else if (result.out) print(result.out.trimEnd());
    if (result.error) print(result.error, 'error');
  }
  $('#prompt').addEventListener('submit', async (e) => {
    e.preventDefault();
    const s = input.value.trim();
    if (busy || !s) return;
    clearComp();
    busy = true;
    input.readOnly = true;
    input.value = '';
    print(ps1() + ' ' + s, 'echo');
    if (s !== history.at(-1)) history = [...history.slice(-59), s];
    pointer = history.length;
    draft = '';
    try {
      await run(s);
    } catch (err) {
      print(err.message, 'error');
    } finally {
      input.readOnly = busy = false;
      if (tab === 'terminal' && !$('#tower').hidden) input.focus({ preventScroll: true });
      scroll();
    }
  });
  input.addEventListener('input', clearComp);
  input.addEventListener('keydown', async (e) => {
    if (e.isComposing) return;
    if (e.key === 'Tab') {
      e.preventDefault();
      if (busy) return;
      if (comp && input.value === comp.applied) {
        comp.idx = (comp.idx + (e.shiftKey ? comp.matches.length - 1 : 1)) % comp.matches.length;
        const hit = comp.matches[comp.idx];
        input.value = comp.head + hit;
        comp.applied = input.value;
        renderComp();
        return;
      }
      clearComp();
      const raw = input.value;
      const hasSpace = /\s/.test(raw);
      let choices,
        base,
        head;
      if (!hasSpace) {
        choices = commands;
        base = raw;
        head = '';
      } else {
        const trailing = /\s$/.test(raw);
        const parts = raw.trimEnd().split(/\s+/);
        const prefix = trailing ? '' : parts.pop();
        const slash = prefix.lastIndexOf('/');
        const dir = slash >= 0 ? prefix.slice(0, slash) || '/' : '.';
        base = slash >= 0 ? prefix.slice(slash + 1) : prefix;
        head = raw.slice(0, raw.length - base.length);
        choices = await files(dir);
      }
      const matches = choices.filter((s) => s.startsWith(base));
      if (!matches.length) return;
      if (matches.length === 1) {
        const hit = matches[0];
        const tail = hit.endsWith('/') ? '' : ' ';
        input.value = head + hit + tail;
      } else {
        const el = document.createElement('div');
        el.className = 'tab-menu';
        log.append(el);
        const hit = matches[0];
        input.value = head + hit;
        comp = { head, matches, idx: 0, applied: input.value, el };
        renderComp();
      }
      return;
    }
    if (e.key !== 'Shift') clearComp();
    if (busy) return;
    if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      if (pointer === history.length) draft = input.value;
      pointer = Math.max(0, Math.min(history.length, pointer + (e.key === 'ArrowDown' ? 1 : -1)));
      input.value = history[pointer] ?? draft;
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'l' || e.key === 'L')) {
      e.preventDefault();
      clearComp();
      log.replaceChildren();
    } else if (e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'c' || e.key === 'C')) {
      if (window.getSelection()?.toString()) return;
      e.preventDefault();
      clearComp();
      if (input.value) print(ps1() + ' ' + input.value + '^C', 'echo');
      input.value = '';
    }
  });
  terminal.addEventListener('keydown', (e) => {
    if (e.target === input || e.isComposing || busy) return;
    if (e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'c' || e.key === 'C')) {
      if (window.getSelection()?.toString()) return;
      e.preventDefault();
      clearComp();
      if (input.value) print(ps1() + ' ' + input.value + '^C', 'echo');
      input.value = '';
      input.focus({ preventScroll: true });
    }
  });
  terminal.addEventListener('click', (e) => {
    if (e.target === terminal || e.target === log) input.focus({ preventScroll: true });
  });
  tools.addEventListener('click', (e) => {
    if (e.target.closest('[data-host=help]')) print(help);
  });
  $('#tower').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-pc]');
    if (b && !b.disabled) show(b.dataset.pc, true);
  });
  prompt();
  show('terminal');
  return {
    show,
    refresh() {},
    back() {
      if (tab === 'requests') {
        show('terminal', true);
        return true;
      }
      return false;
    },
    focus() {
      if (tab === 'terminal') show(tab);
    },
  };
}
