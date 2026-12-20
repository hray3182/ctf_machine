import { $, esc, icon, copy, download } from './common.js';

const hints = {
  0: [
    '預設的 /wp-admin/ 已經關掉了。可以從「主機 → 請求」看首頁的 HTML 原始碼，或翻站上寫 WordPress REST API 的那篇筆記。',
    '首頁 HTML 裡有一段沒刪掉的註解，/wp-json/wp/v2/users 的簡介裡也有寫到新入口。（/robots.txt 列的 /corner-admin/ 是舊的，會 404。）',
    '真正的入口是 /corner-admin-2023/。順便從 /wp-json/wp/v2/users 可以拿到管理者帳號。',
  ],
  1: [
    '登入頁要帳號和密碼。帳號可以從 /wp-json/wp/v2/users 的 slug 欄位拿到。',
    '密碼不是明文寫在文章裡。翻 8 月 30 日那篇「整理舊密碼」，再對照站名的來源。',
    '站名是小芸取的（在「關於這裡」），拍照那天是 8 月 15 日。密碼就是站名加四位月日。',
  ],
  2: [
    '後台的 Corner Backup 會產生帶 file 參數的下載連結。',
    '外掛原始碼在 /wp-content/plugins/corner-backup/download.phps。看它怎麼處理 file。',
    '它只跑一次 str_replace("../")。把每一層寫成 ....// ，取代後會留下 ../ ，往上兩層再進 backups。',
  ],
  3: [
    '後台「內部還原 API」頁面有一組 viewer 權杖，先拿它打 /api/internal/status 看權限與格式。',
    'corner.env 寫了密鑰格式是 corner-deploy- 加上 4 位小寫十六進位（0000-ffff）。可以拿這組 viewer 權杖在自己電腦離線跑迴圈算 HMAC-SHA256 找出密鑰，也可以留意 corner.env 提到驗證時會照 header 的 alg 走。',
    '離線爆破出的密鑰是 corner-deploy-7f2a，用它簽一組 role=deployer 的 HS256，或把 header 改成 {"alg":"none"} 拿掉簽章。最後 POST /api/internal/restore，內容 {"snapshot":"2023-11-12"}。',
  ],
  4: ['點書桌上的印表機，取出回條後就能複製 Flag。'],
};
const goals = [
  '1/4 找出藏起來的後台入口',
  '2/4 試登管理者帳號',
  '3/4 測試備份外掛能否讀出設定',
  '4/4 取得 deployer 權杖並觸發還原',
  '到印表機領取檢測回條',
];
const cta = (act, label, shape = 'nextarrow', cls = 'cta') =>
  `<button class="${cls}" data-act="${act}">${label} ${icon(shape)}</button>`;
const back = `<button class="subtle" data-open="desk">返回書桌</button>`;
const actionRow = (s) => `<div class="actions">${s}</div>`;
const chips = (flags) =>
  flags.length
    ? `<div class="flags">${flags.map((f) => `<code>${esc(f)}</code>`).join('')}</div>`
    : '';

export function story(g) {
  const stage = () => g.state.stage;
  const box = $('#case-note');
  let counts = {};
  function goal() {
    return goals[Math.min(stage(), 4)];
  }
  function status() {
    const s = stage();
    $('#goal span').textContent = goal();
    const target = s >= 4 ? 'printer' : s >= 2 ? 'tower' : 'monitor';
    for (const b of $('#markers').querySelectorAll('button')) {
      b.classList.toggle('target', b.dataset.hit === target);
    }
    $('#dock [data-act=request]').classList.toggle('pending', !!g.local.unread);
    const seen = g.local.seen || 0;
    if (g.state.flags.length > seen) {
      const fresh = g.local.begun;
      g.local.seen = g.state.flags.length;
      g.persist();
      if (!fresh) return;
      const flag = g.state.flags[g.state.flags.length - 1];
      g.sound('stamp');
      g.modal(
        '關卡通過',
        `<div class="flag-card"><span>已記錄</span><code>${esc(flag)}</code></div>
       <p>${goal()}</p>${actionRow(`<button class="cta" data-act="dismiss">繼續</button>`)}`,
        'flag-pop',
      );
    }
  }
  function request() {
    const s = Math.min(stage(), 4);
    const beats = [
      `<p>舊書籤的 /wp-admin/ 我已經先關 404 了<br>看你從外面找不找得到真入口</p>`,
      `<p>這都能被你翻到喔</p><p>那順便試試後台帳密扛不扛得住</p>`,
      `<p>真的進得去喔……</p><p>我寫的備份外掛也幫我看一下<br>備份目錄鎖成 root 了，看外面讀不讀得到</p>`,
      `<p>連那裡都能繞過去喔</p><p>最後幫我測還原 API，看能不能把 11/12 那份拉回來</p>`,
      `<p>首頁兩杯都在耶</p><p>檢測回條在印表機上<br>明天照你找到的四個洞一起修</p>`,
    ];
    let threadHTML = beats[0];
    for (let i = 1; i <= s; i++) {
      const f = g.state.flags[i - 1];
      if (f) threadHTML += chips([f]);
      threadHTML += beats[i];
    }
    const task = [
      cta('admin', '開啟網站'),
      cta('admin', '開啟網站'),
      cta('backups', '開啟備份頁', 'history'),
      cta('api', '開啟 API 頁', 'key'),
      cta('receipt', '查看回條', 'print'),
    ][s];
    g.local.unread = false;
    g.persist();
    status();
    g.modal(
      '阿哲',
      `<div class="messages"><div class="when">11 月 26 日　凌晨 3:18</div>${$('#letter .bubbles').innerHTML}${threadHTML}</div>${actionRow(task)}`,
      'inbox-pop',
    );
    const thread = $('.messages');
    thread.scrollTop = thread.scrollHeight;
  }
  function hint(next = false) {
    const s = Math.min(stage(), 4),
      list = hints[s];
    const n = (counts[s] = Math.min(list.length, (counts[s] || 0) + (next ? 1 : 0)));
    const reveals = list.length > 1 && n === list.length - 1;
    const nextBtn =
      n < list.length
        ? cta(reveals ? 'hint-confirm' : 'hint', n ? '下一則提示' : '顯示提示', 'lamp')
        : '';
    g.modal(
      '提示',
      `<div class="hint-list"><span>${goal()}</span>
     ${list
       .slice(0, n)
       .map((h, i) => `<div><b>${i + 1}</b><p>${h}</p></div>`)
       .join('')}</div>
     ${actionRow(`<button class="subtle" data-act="dismiss">返回遊戲</button>` + nextBtn)}`,
    );
    $('#pop').scrollTop = $('#pop').scrollHeight;
  }
  function confirmHint() {
    g.modal(
      '確認揭露答案',
      `<p>下一則提示會直接說出這一關的關鍵解法與答案。確定要查看嗎？</p>
      ${actionRow(`<button class="subtle" data-act="hints">先不要</button><button class="danger" data-act="hint">確定查看</button>`)}`,
    );
  }
  function object(name) {
    let content = '';
    const done = stage() >= 4;
    if (name === 'note') {
      const btn = g.state.logged_in
        ? cta('backups', '查看備份', 'history')
        : cta('shell', '開啟終端機', 'terminal');
      content = `<span class="label">CORNER BACKUP</span><h2>每日備份排程</h2>
     <div class="bill"><span>媒體庫</span><b>23:55</b><span>資料庫</span><b>23:59</b></div>
     <p>檔案在 /var/www/corner/backups。</p>${actionRow(back + btn)}`;
    }
    if (name === 'photos')
      content = `<span class="label">08　/　15</span><h2>窗邊那桌</h2>${actionRow(back + cta('reverse', '翻到背面', 'refresh'))}`;
    if (name === 'reverse')
      content = `<span class="label">08　/　15　　20:14</span><h2>用這張啦.jpg</h2>
     <p>角落開站那天在咖啡廳拍的。</p>${actionRow(`<button class="subtle" data-act="front">翻到正面</button>` + cta('august', '查看當時的對話', 'chat'))}`;
    if (name === 'printer')
      content = done
        ? `<span class="label">CORNER　/　01</span><h2>列印完成</h2>${actionRow(back + cta('receipt', '取出回條', 'print'))}`
        : `<span class="label">CORNER　/　01</span><h2>目前沒有列印工作</h2><p>還原成功後，印表機會自動列印回條。</p>${actionRow(back)}`;
    if (!content) return;
    g.look(name, `<section class="found">${content}</section>`);
    g.sound('paper');
  }
  function receipt() {
    if (!g.state.receipt) return;
    const { receipt, site } = g.state;
    g.local.collected = true;
    g.persist();
    g.modal(
      '角落　／　還原回條',
      `<article class="receipt">
    <div class="print-top"><b>CORNER</b><span>01　/　OK</span></div>
    <img src="${esc(site.image)}" alt="回條上的兩杯咖啡">
    ${receipt.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
    <div class="flag"><code id="flag">${esc(receipt.flag)}</code><button data-act="copy-flag" aria-label="複製 Flag" title="複製 Flag">${icon('copy')}</button></div>
   </article>
   <div class="messages after"><span>阿哲　剛剛</span><p>兩杯都在</p><p>謝啦</p></div>
   ${actionRow(cta('save-flag', '下載回條', 'save'))}`,
      'receipt-pop',
    );
    g.sound('end');
  }
  async function action(act, b) {
    switch (act) {
      case 'request':
        if (stage() >= 4 && b.id === 'goal') receipt();
        else request();
        break;
      case 'hints':
        hint();
        break;
      case 'hint-confirm':
        confirmHint();
        break;
      case 'hint':
        hint(true);
        break;
      case 'admin':
        g.open('monitor');
        g.wp.show('site');
        break;
      case 'backups':
        g.open('monitor');
        g.wp.section('backups');
        break;
      case 'api':
        g.open('monitor');
        g.wp.section('api');
        break;
      case 'shell':
        g.open('tower');
        g.pc.show('terminal', true);
        break;
      case 'terminal':
        g.open('tower');
        g.pc.show('requests', true);
        break;
      case 'verify':
        g.open('phone', { view: 'web' });
        break;
      case 'august':
        g.open('phone', { view: 'moment', at: '08-15 20:12', text: '不然叫角落好了' });
        break;
      case 'front':
        object('photos');
        break;
      case 'reverse':
        object('reverse');
        break;
      case 'receipt':
        receipt();
        break;
      case 'copy-flag': {
        if (await copy(g.state.receipt.flag)) {
          b.title = b.ariaLabel = '已複製';
          b.innerHTML = icon('check');
        } else window.getSelection().selectAllChildren($('#flag'));
        break;
      }
      case 'save-flag': {
        const body = await fetch('/api/receipt')
          .then((r) => r.text())
          .catch(() => JSON.stringify({ version: 1, flag: g.state.receipt.flag }));
        download(body, 'corner-receipt.json');
        break;
      }
    }
  }
  return { action, object, status, goal };
}
