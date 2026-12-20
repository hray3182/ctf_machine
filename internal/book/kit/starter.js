// Corner R-03. Edit the three functions below and reload proof.html,
// or implement them on window.R03 in a local DevTools snippet.
// The framing helpers use native Web Crypto. No network requests are made.
(() => {
  'use strict';
  const job = JSON.parse(document.getElementById('job').textContent);
  const utf8 = new TextEncoder();
  const text = new TextDecoder('utf-8', { fatal: true });
  const decode = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const encode = bytes =>
    btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

  const R03 = {
    job,
    decode,
    encode,
    utf8,

    paperBytes() {
      // Return the 48 bytes from the three print strips as a Uint8Array.
      throw new Error('請先完成 paperBytes()，讀取三張票根。');
    },

    async makeKey(info) {
      // Return a CryptoKey for this direction. Use this.paperBytes() and this.job.
      throw new Error('請在 makeKey(info) 裡衍生金鑰。');
    },

    trace(records) {
      // Return a new array of records in print order. Each input is {id, next, x, y}.
      throw new Error('請在 trace(records) 裡還原印頭的路線。');
    },
  };

  async function openJWE(compact, key) {
    const [header, wrapped, iv, body, tag] = compact.split('.');
    const { alg, enc } = JSON.parse(text.decode(decode(header)));
    if (alg !== 'dir' || enc !== 'A256GCM' || wrapped || decode(tag).length !== 16)
      throw new Error('列印檔的 JWE 格式不符。');
    const bytes = Uint8Array.from([...decode(body), ...decode(tag)]);
    const out = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: decode(iv),
        additionalData: utf8.encode(header),
        tagLength: 128,
      },
      key,
      bytes
    );
    return text.decode(out);
  }

  async function closeJWE(csv, key) {
    const header = encode(utf8.encode(JSON.stringify({ alg: 'dir', enc: 'A256GCM' })));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const out = await crypto.subtle.encrypt(
      {
        name: 'AES-GCM',
        iv,
        additionalData: utf8.encode(header),
        tagLength: 128,
      },
      key,
      utf8.encode(csv)
    );
    const bytes = new Uint8Array(out);
    return [header, '', encode(iv), encode(bytes.slice(0, -16)), encode(bytes.slice(-16))].join('.');
  }

  R03.run = async function () {
    if (!globalThis.crypto?.subtle) throw new Error('這個瀏覽器沒有提供 Web Crypto。請在本機開啟校樣。');
    const read = await this.makeKey(job.read);
    if ((await openJWE(job.sample, read)) !== job.check) throw new Error('試印單與原稿不符。');
    const csv = await openJWE(job.queue, read);
    const [header, ...lines] = csv.trimEnd().split(/\r?\n/);
    if (header !== 'id,next,x,y') throw new Error('列印檔缺少欄位。');
    const records = lines.map(line => {
      const [id, next, x, y] = line.split(',');
      return { id, next, x, y };
    });
    const rows = await this.trace(records);
    if (!Array.isArray(rows) || rows.length !== job.points) throw new Error('回傳筆數與原稿不同。');
    const result = [header, ...rows.map(r => [r.id, r.next, r.x, r.y].join(',')), ''].join('\n');
    return closeJWE(result, await this.makeKey(job.print));
  };

  window.R03 = R03;
  const button = document.getElementById('tryprint');
  const status = document.getElementById('status');
  button.disabled = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    status.className = '';
    status.textContent = '試印中…';
    try {
      const reply = await R03.run();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([reply], { type: 'application/jose' }));
      link.download = 'reply.jwe';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      status.textContent = '已產生 reply.jwe，請回主機交給印表機。';
    } catch (err) {
      status.className = 'bad';
      status.textContent =
        err.name === 'OperationError' ? 'GCM 驗證失敗。請核對讀檔設定。' : String(err.message || err);
      console.warn(err);
    } finally {
      button.disabled = false;
    }
  });
})();
