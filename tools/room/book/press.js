import { CompactEncrypt, compactDecrypt, base64url } from 'jose';
import { esc, stepHeader, tip, btn, icon, next, records } from './shared.js';

const utf8 = new TextEncoder();
const protectedHeader = { alg: 'dir', enc: 'A256GCM' };
export const replyLimit = 16 * 1024;
export const emptyBench = () => ({ selected: [], info: '', sample: false, rows: [], order: '', reply: '' });

export async function exportKit(proof) {
  const result = await fetch('/kit', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(proof),
  });
  if (!result.ok) throw Error('無法打包這份列印檔。');
  saveAs(await result.blob(), 'corner-R03.zip');
}
export function saveAs(blob, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

// The built-in bench and external solutions operate on exactly the same JWE.
// Never evaluate user input or run a shell. JOSE authenticates the header.
export async function runBench(g, command) {
  if (g.proof.web) throw Error('實作版請使用校樣和自己的程式。');
  const lab = g.lab,
    packet = g.proof.job;
  if (!globalThis.crypto?.subtle) throw Error('瀏覽器沒有提供 Web Crypto。可以下載材料包，改用自己的程式。');
  if (lab.selected.length !== 3) throw Error('請選滿三卷紙。');
  const info = lab.info.trim();
  if (!info) throw Error('請填入 info。格式可以查「檔案規格」。');
  const raw = new Uint8Array(48);
  lab.selected.forEach((day, i) => raw.set(base64url.decode(packet.reels[day]), 16 * i));
  const seed = await crypto.subtle.importKey('raw', raw, 'HKDF', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    {
      name: 'HKDF',
      hash: 'SHA-256',
      salt: base64url.decode(packet.salt),
      info: utf8.encode(info),
    },
    seed,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
  if (command === 'seal') {
    const ids = orderOf(lab);
    if (!lab.rows.length || ids.length !== lab.rows.length || new Set(ids).size !== ids.length)
      throw Error('每一筆編號都要用一次。');
    const rows = ids.map(id => lab.rows.find(line => line[0] === id));
    if (rows.some(row => !row)) throw Error('有個編號不在原稿裡。請核對 id。');
    const text = 'id,next,x,y\n' + rows.map(row => row.join(',')).join('\n') + '\n';
    lab.reply = await new CompactEncrypt(utf8.encode(text)).setProtectedHeader(protectedHeader).encrypt(key);
    return;
  }
  let data;
  try {
    const opened = await compactDecrypt(command === 'sample' ? packet.sample : packet.queue, key, {
      keyManagementAlgorithms: ['dir'],
      contentEncryptionAlgorithms: ['A256GCM'],
    });
    data = new TextDecoder('utf-8', { fatal: true }).decode(opened.plaintext);
  } catch {
    throw Error('GCM 驗證失敗。請核對讀檔設定。');
  }
  if (command === 'sample') {
    if (data !== 'R-03 READY\n') throw Error('試印單和原稿不符。');
    lab.sample = true;
    return;
  }
  const [header, ...rows] = data.trimEnd().split(/\r?\n/);
  if (
    header !== 'id,next,x,y' ||
    !rows.length ||
    rows.some(r => !/^(?:[A-Z]{2}|START),(?:[A-Z]{2})?,\d{1,2},\d{1,2}$/.test(r))
  )
    throw Error('列印檔的欄位不齊。');
  lab.rows = rows.map(row => row.split(','));
  lab.order = '';
  lab.info = '';
}

export const orderOf = lab =>
  lab.order
    .trim()
    .toUpperCase()
    .split(/[\s,，]+/)
    .filter(Boolean);
export function plot(g) {
  if (g.page.ink) return g.page.ink;
  if (g.view !== 'bench' || !g.lab.rows.length) return [];
  const { lab } = g;
  const order = orderOf(lab);
  const rows = order.length ? order.map(id => lab.rows.find(r => r[0] === id)).filter(Boolean) : lab.rows;
  return rows.map(r => [Number(r[2]), Number(r[3])]);
}

export function drawing(points) {
  return `<svg viewBox="0 0 100 100" aria-label="印頭路線" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><polyline pathLength="1" stroke-width="2.4" points="${points.map(p => p.join(',')).join(' ')}"/><g fill="currentColor">${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g></svg>`;
}

function proofCard(g) {
  const { dates, job } = g.proof;
  // A regular form opens the local proof without putting a 4 KB JWE in a URL.
  const payload = esc(JSON.stringify({ web: true, dates, job }));
  return `<div class="webproof">
    <div class="proof-label"><span>WordPress　／　文章校樣</span><code>${esc(job.layout.slice(0, 7))}</code></div>
    <h3>有來有回</h3>
    <p>我把我們的對話印成了票根。一人留一半。</p>
    <div class="turns">
      <form id="proof" method="post" action="/proof" target="_blank" rel="noopener">
        <input type="hidden" name="proof" value="${payload}">
        <button type="submit" class="primary" title="在新分頁開啟校樣">打開校樣 ${icon('right')}</button>
      </form>
      ${btn('kit', icon('save') + ' 下載 ZIP')}
    </div>
    </div>
    ${tip('打開校樣後，可以用瀏覽器的開發者工具寫程式。ZIP 裡另附 JavaScript 和 Python 起始程式。')}`;
}

export function press(g) {
  const reply = esc(g.lab.reply),
    web = g.proof.web;
  const source = web
    ? proofCard(g)
    : `<div class="choice"><strong>自己寫程式</strong>
    ${tip('材料包內有兩份 JWE、格式說明和 Python 起始程式。也可以用別的語言。')}
    <div class="turns">${btn('kit', icon('save') + ' 下載 ZIP')}${btn('spec', '檔案規格')}</div></div>`;
  return (
    stepHeader(web ? 'R–03　/　WEB' : 'R–03　/　JWE', '列印佇列') +
    `<div class="scroll prose press">
    <p>列印檔裡的座標順序亂了。請還原印頭走過的路線，加密後交回來。</p>
    ${source}
    ${records(g, true)}
    <div class="choice"><label for="reply">交回 reply.jwe</label>
    <textarea id="reply" spellcheck="false" maxlength="${replyLimit}" placeholder="貼上加密後的 JWE，或從下方選擇檔案。" rows="3">${reply}</textarea>
    <div class="turns">${btn('import-job', '選擇 .jwe 檔')}${reply ? btn('save-job', '另存回傳檔') : ''}</div>
    <input id="replyFile" type="file" accept=".jwe" hidden>
    </div>
    ${web ? '' : tip('工作台可以直接解密、排列座標和加密。')}
    </div><footer>${web ? btn('spec', '檔案規格') : btn('bench', '開工作台')}${next('send-job', '交給印表機', reply ? '' : 'disabled')}</footer>`
  );
}

export function spec(web) {
  const reels = web
    ? `<p>每張票根的紙條上有 16 個 <code>&lt;data&gt;</code> 元素。每個 <code>value</code> 都是十進位的一個位元組。按紙本的版面從左到右讀，依票根 A、B、C 的順序接成 48 bytes 的 IKM。</p>
    <p>校樣裡的 <code>#job</code> 和下載包的 <code>job.json</code> 存有同一份資料。可在校樣分頁的開發者工具裡使用 <code>window.R03</code>，或解壓縮後編輯 <code>starter.js</code>，重新整理 <code>proof.html</code>。</p>`
    : `<p>在 <code>job.json</code> 的 <code>reels</code> 裡，依票根 A、B、C 的日期各取一段。三段分別做 Base64url 解碼，再把位元組接成 48 bytes 的 IKM。</p>`;
  return `<div class="prose spec">
    ${reels}
    <p>主機採用 <strong>JWE Compact</strong>。讀檔和回傳都選 <code>alg=dir</code>、<code>enc=A256GCM</code>。</p>
    <p>用 <strong>HKDF-SHA-256</strong> 衍生 32 bytes。salt 要先做 Base64url 解碼，info 取下表字串的 UTF-8 位元組。</p>
    <table><tbody><tr><th>讀檔</th><td><code>R03/read</code></td></tr><tr><th>回傳</th><td><code>R03/print</code></td></tr></tbody></table>
    <p>試印單 <code>sample.jwe</code> 的明文是 <code>R-03 READY</code> 加上一個 LF。列印檔 <code>queue.jwe</code> 的明文是 UTF-8 CSV。</p>
    <p>每一列記錄一個落筆點。<code>id</code> 是編號，<code>next</code> 是下一點的編號，終點留空。<code>x</code> 和 <code>y</code> 是座標。</p>
    <p>回傳的 CSV 必須保留標題列和全部資料，只調整各列的順序。請用新的隨機 IV 加密，輸出一行 JWE。</p>
    ${web ? tip('上傳 reply.jwe，或貼上整行 JWE。試印單只用來核對讀檔結果。') : tip('工作台會處理 Base64url、CSV 格式、IV 和 JWE 標頭。')}
  </div><footer>${next('close', '關閉規格')}</footer>`;
}

export function bench(g) {
  const { selected, sample, rows, info, order } = g.lab;
  const queue = g.proof.job;
  const keyField = `<label class="info">info<input id="info" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="區分大小寫" value="${esc(info)}"></label>`;
  const body = rows.length
    ? `
    <p>點選表格裡的編號，或直接輸入排列順序。每筆資料都要用一次。</p>
    <div class="trail"><div id="path">${drawing(plot(g))}</div><div><label for="order">印頭順序　<output id="total">${orderOf(g.lab).length} / ${rows.length}</output></label>
    <textarea id="order" spellcheck="false" maxlength="130" rows="2" placeholder="編號之間用空格隔開">${esc(order)}</textarea></div></div>
    <div class="turns">${btn('undo', '退一筆')}${btn('empty', '清除順序')}</div>
    <div class="csv"><div class="csvrow"><span>id</span><span>next</span><span>x</span><span>y</span></div>
    ${rows.map(([id, next, x, y]) => btn('point', `<span>${esc(id)}</span><span>${esc(next)}</span><span>${esc(x)}</span><span>${esc(y)}</span>`, 'csvrow', `data-row="${esc(id)}" aria-pressed="${orderOf(g.lab).includes(id)}"`)).join('')}</div>
    ${keyField}${btn('decrypt-again', '回到解密設定', 'under')}
    `
    : `
    <p>點選三卷紙來設定順序。再點一次可以取消。</p>
    ${records(g, true)}
    <div class="spools">
    ${Object.keys(queue.reels)
      .sort()
      .map(d =>
        btn(
          'reel',
          `<strong>${esc(d)}</strong><samp>${esc(queue.reels[d])}</samp><b>${'ABC'[selected.indexOf(d)] || '＋'}</b>`,
          'reel',
          `data-date="${esc(d)}" aria-pressed="${selected.includes(d)}"`
        )
      )
      .join('')}
    </div>
    <div class="salt"><code>salt</code> <samp>${esc(queue.salt)}</samp></div>
    <p>HKDF-SHA-256　／　32 bytes</p>
    ${keyField}
    ${btn('sample', sample ? '✓　R-03 READY' : '驗證 sample.jwe')}
    `;
  return (
    stepHeader('WEB CRYPTO　/　A256GCM', rows.length ? '接回印頭路線' : '解開列印檔', 'press') +
    `<div class="scroll prose work">${body}</div>
      <footer>${btn('spec', '檔案規格')}${rows.length ? next('seal', '加密回傳檔') : next('unseal', '解開 queue.jwe')}</footer>`
  );
}
