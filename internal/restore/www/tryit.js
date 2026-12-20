import { $, esc, request } from './common.js';

const presets = [
  ['首頁', 'GET', '/'],
  ['robots.txt', 'GET', '/robots.txt'],
];

export function tryit() {
  const box = $('#requests');
  box.innerHTML = `<div class="try-head">
    <select id="try-preset" aria-label="範例"><option value="">範例…</option>${presets
      .map((p, i) => `<option value="${i}">${esc(p[0])}</option>`)
      .join('')}</select>
    <select id="try-method" aria-label="方法"><option>GET</option><option>POST</option></select>
    <input id="try-path" value="/" aria-label="路徑" spellcheck="false">
    <button class="cta" id="try-send">送出</button>
  </div>
  <label class="try-field">標頭（一行一個 <code>名稱: 值</code>）<textarea id="try-headers" rows="2" spellcheck="false" placeholder="Authorization: Bearer ..."></textarea></label>
  <label class="try-field">內容<textarea id="try-body" rows="2" spellcheck="false"></textarea></label>
  <p class="try-note">請求會直接送到本機站台並沿用目前的登入狀態，也可以改用 curl 測試。</p>
  <pre id="try-out" class="try-out"></pre>`;
  $('#try-preset').addEventListener('change', (e) => {
    const p = presets[+e.target.value];
    if (!p) return;
    $('#try-method').value = p[1];
    $('#try-path').value = p[2];
    $('#try-body').value = p[3] || '';
  });
  $('#try-send').addEventListener('click', send);
  async function send() {
    const headers = {};
    for (const line of $('#try-headers').value.split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    const out = $('#try-out');
    out.textContent = '傳送中…';
    try {
      const r = await request('try', {
        method: $('#try-method').value,
        path: $('#try-path').value,
        headers,
        body: $('#try-body').value,
      });
      const head = Object.entries(r.headers)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');
      out.textContent = `${r.status}\n${head}\n\n${r.body.slice(0, 4000)}`;
    } catch (err) {
      out.textContent = err.message;
    }
  }
}
