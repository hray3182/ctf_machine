import {
  esc,
  btn,
  next,
  icon,
  hour,
  tip,
  stepHeader,
  records,
  dialogue,
  phone,
  clueView,
  objective,
} from './shared.js';
import { places } from './town.js';
import { pins } from './film.js';
import { bench, press, drawing } from './press.js';

// Use the same line as the phone so the opening follows edits to the conversation.
export function goal(g) {
  const opening = g.view === 'desk' && g.step === 'read' && !g.seen;
  const call = g.page.start.lines[1];
  const heading = g.page.ticket ? '最後一頁完成了' : '補完最後一頁';
  const task = g.page.draft
    ? `紙人放在了「${places[g.proof.pawn - 1]}」。${g.page.ticket ? '翻到最後一頁，就能取下票根。' : objective(g)[0]}`
    : '阿哲回訊息時，人在哪裡？找出那個地方，把他的紙人放上去。';
  return `<article class="booklet ${opening ? 'opening' : ''}">
    <header>
      <div class="dateline"><span>九月二十五日</span><time>19:51</time></div>
      <h2 id="dialogTitle">那通沒講成的電話</h2>
      <svg class="skyline" viewBox="0 0 420 59" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="293" cy="27" r="16" fill="#f8cd86"/>
        <path fill="#456361" d="M0 29l52 8 40-19 59 20 54-9 32 5 50-14 29 7 40-12 64 17v27H0z"/>
        <path fill="#284d4b" d="M0 37l80-4 39 12 67-17 62 15 55-12 35 3 53-13 29 3v35H0z"/>
        <path fill="#122e30" stroke="#dfb779" stroke-width=".85" d="M-1 22h18v13h11V9h25v31h15V29h19v16h29V34h13v7h18V26h14v18h11V18h24v32h28V37h15V24h20v19h11V33h11v17h31V29h16V15h22v28h10V32h17V5h22v32h22v24H-1z"/>
        <path stroke="#face8a" stroke-width="3" stroke-dasharray="3 4" d="M5 30h9m20-14h15m-15 7h5m0 7h10m25 6h9m69-3h4m23-8h14m-7 7h6m-13 7h8m42 5h6m10-13h12m-10 6h6m82-15h12m-5 7h4m-30 6h6m61-23h8m-8 7h12m-5 8h5m-12 7h5m-22 5h9"/>
      </svg>
    </header>
    <div class="leaf">
      <div class="excerpt"><span>${esc(call.who)} <time>${esc(call.time)}</time></span><q>${esc(call.text)}</q></div>
      <p>阿哲隔了十九分鐘才回她。那晚的對話印在桌上的立體書裡，阿哲的紙人還夾在書頁間。</p>
      <h3>${icon('book')}${heading}</h3>
      <p>${task}</p>
    </div>
    <footer>${
      opening
        ? btn('close', '先看書桌') + next('phone', '拿起手機', 'autofocus')
        : next('close', '繼續玩', 'autofocus')
    }</footer>
  </article>`;
}

export function imprint(g) {
  return `<div class="imprint-places"><span>鉛筆記號<strong>${places[g.proof.guess - 1]}</strong></span>
    <span>最後壓印<strong>${places[g.proof.pawn - 1]}</strong></span></div>`;
}

export function terminal(g) {
  if (g.printed)
    return (
      stepHeader('CORNER  /  R–03', '印表機') +
      `<div class="scroll prose">${records(g)}
    <samp class="printout">print ${g.proof.dates.join(' ')}<br>透明片已送到出紙口。</samp>
    <div class="imprint">${drawing(g.page.ink)}<small>印頭路線　${g.page.ink.length} 個落筆點</small></div>
    </div><footer>${next('book', '把透明片放到書上')}</footer>`
    );
  return (
    stepHeader('CORNER  /  R–03', '主機') +
    `<div class="scroll prose terminal">
    ${records(g, true)}
    <p>依票根 A、B、C 的順序輸入日期，月和日各寫兩碼。</p>
    <samp>print MMDD MMDD MMDD</samp>
    <div id="log" aria-live="polite">${g.log.map(line => '<samp>' + esc(line) + '</samp>').join('')}</div>
    <form id="shell"><label><span>›</span><input id="cmd" placeholder="help" maxlength="64" aria-label="輸入印表機指令" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" value="${esc(g.cmd)}"></label>
    <button type="submit" class="primary" aria-label="執行">執行</button></form>
    ${tip('輸入 help 可以查看指令。')}
  </div><footer>${btn('desk', '回書桌')}${next(g.page.stage === 'read' ? 'phone' : 'search', '看手機')}</footer>`
  );
}
export function bookPage(g) {
  if (g.view === 'window') {
    return (
      stepHeader('09 / 25　　19:50', '窗裡有光') +
      `<div class="scroll prose">
    ${g.proof.guess !== g.pawn ? `<div class="pencil">鉛筆記號　<s>${places[g.proof.guess - 1]}</s></div>` : ''}
    <div class="stamp">★　${places[g.pawn - 1]}</div>
    </div>
    <footer>${next('draft', '推開窗戶')}</footer>`
    );
  }
  if (g.view === 'align') {
    const arrow = (id, name, off) =>
      btn(id, icon(id), 'tool', `aria-label="${name}" title="${name}" ${off ? 'disabled' : ''}`);
    const f = g.film;
    return (
      stepHeader('09 / 25　　透明片', '三次碰面') +
      `<div class="scroll prose alignment">
    ${records(g, true)}
    <p>每張票根對應一個碰面的地點。星號留給阿哲。</p>
    <div class="turns">${btn('turn', icon('turn') + ' 轉九十度')}${btn('flip', icon('flip') + ' 翻面')}</div>
    <div class="directions">${arrow('left', '往左移', !f.x)}${arrow('up', '往上移', !f.y)}${arrow('down', '往下移', !!f.y)}${arrow('right', '往右移', !!f.x)}</div>
    <p class="position">紙人　<strong>${places[g.pawn - 1]}</strong>　　★　<strong>${places[pins(g.film)[3] - 1]}</strong></p>
    ${tip('點地名移動紙人。拖曳透明片或按方向鍵可以挪動整張。')}
    </div><footer>${btn('search', icon('phone') + ' 翻舊訊息')}${next('stamp', '壓印')}</footer>`
    );
  }
  const first = g.page.stage === 'read';
  return (
    stepHeader('09 / 25　　19:50', '阿哲在哪裡回訊息？') +
    `<div class="scroll prose">
    <div class="snippet">${dialogue(g.page.start)}</div>
    <p>${first ? '先猜猜看。點一下地名，把阿哲的紙人放上去。用鉛筆做的記號，之後還能改。' : '點一下地名，就能挪動阿哲的紙人。'}</p>
    <div class="position">紙人　<strong>${g.pawn ? places[g.pawn - 1] : '還在手上'}</strong></div>
    </div>
    <footer>${first ? btn('phone', '看手機') : btn('search', '翻舊訊息')}
    ${first ? next('guess', '用鉛筆記下來', g.pawn ? '' : 'disabled') : next('note', '看便條')}</footer>`
  );
}

export function draft(g) {
  const { At, Title, Body, Opening } = g.page.draft;
  const log = g.page.record;
  return (
    stepHeader('WordPress　/　角落', '編輯文章') +
    `<div class="scroll prose article">
    <div class="wpstatus">草稿　　上次儲存於 ${esc(At)}</div>
    <h3>${esc(Title)}</h3>
    <p>${esc(Opening)}</p>${Body.split('\n\n')
      .map(p => '<p>' + esc(p) + '</p>')
      .join('')}
    <div class="history">${esc(log.At.slice(5).replace('-', '/'))}　${esc(log.What)}　${esc(log.Note)}</div>
    </div><footer>${next('thread', '抽出書裡的拉頁')}</footer>`
  );
}

export function thread(g) {
  return (
    stepHeader('09 / 18　　拉頁', '小芸回家的路') +
    `<div class="instructions">阿哲陪她走了多久？選兩句訊息，標出這段路的起點和終點。</div>
    <div class="scroll messages">${dialogue(g.page.monday, { choices: g.lines, selectable: true })}</div>
    <footer><span id="rangeText">${selection(g)}</span>${next('attach', '裝上拉頁', g.lines.length === 2 ? '' : 'disabled')}</footer>`
  );
}
export function selection(g) {
  const picked = g.lines.map(id => g.page.monday.lines.find(m => m.id === id)?.time || '—');
  return (picked[0] || '--:--') + '　→　' + (picked[1] || '--:--');
}

function slider(other, g) {
  const value = Math.round((other ? g.opposite : g.walk) * 100);
  const pair = other
    ? ['19:50', '19:51']
    : g.proof.lines.map(id => g.page.monday.lines.find(m => m.id === id).time);
  return `<div class="mechanism">
   <label for="handle">${other ? '把小芸這一面的紙條拉出來。' : '把紙條往右拉，陪她走回去。'}</label>
   <output id="clock">${hour(...pair, value / 100)}</output>
   <input id="handle" type="range" min="0" max="100" value="${value}" aria-label="${other ? '小芸那一面' : '小芸走回去的路'}" data-from="${pair[0]}" data-to="${pair[1]}" style="--value:${value}%">
   <div class="ends"><time>${pair[0]}</time><time>${pair[1]}</time></div></div>`;
}

export function pull(g) {
  const day = g.page.monday;
  return (
    stepHeader('09 / 18　　阿哲這一面', '小芸') +
    `<div class="scroll messages">
    <div class="liveChat">${dialogue({ ...day, lines: day.lines.slice(7) }, { limit: g.walk >= 0.99 ? 7 : 4 })}</div></div>
    ${slider(false, g)}
    <footer>${btn('reread', '九月十八日')}${next('reverse', '把書轉過來', g.walk >= 0.99 ? '' : 'disabled')}</footer>`
  );
}
export function reverse(g) {
  return (
    stepHeader('09 / 25　　小芸這一面', '阿哲') +
    `<div class="scroll messages">
    <div class="liveChat">${dialogue(g.page.start, { other: true, limit: g.opposite >= 0.99 ? 6 : 4 })}</div></div>
    ${slider(true, g)}
    <footer>${btn('again', '轉回去')}${next('finish', '翻後來的私訊', g.opposite >= 0.99 ? '' : 'disabled')}</footer>`
  );
}
export function matches(g) {
  if (!g.lookup) return '';
  const hits = g.page.results || [];
  if (!hits.length) return tip('後來小芸沒用過這兩個字。換個詞找找看。');
  return (
    tip('點一下訊息，把它夾進書裡。') +
    hits
      .map(l =>
        btn(
          'link',
          `<code>${esc(l.time.replace('-', '/'))}</code><span>${esc(l.text)}</span>`,
          'result',
          `data-index="${l.id}"`
        )
      )
      .join('')
  );
}
function compare(g) {
  return (
    stepHeader('小芸的手機　/　9 月 25 日以後', '她後來有提起這件事嗎？') +
    `
    <div class="lookup">
      <label for="pair">從阿哲當晚的回覆裡挑兩個連在一起的字，搜尋小芸後來的訊息。</label>
      <form id="lookup"><input id="pair" maxlength="12" value="${esc(g.lookup || '')}" autocomplete="off" placeholder="輸入兩個字"><button class="primary" type="submit">${icon('search')}搜尋</button></form>
    </div>
    <div class="scroll" id="answers">${matches(g)}</div>
    <footer>${btn('back-side', '再看九月二十五日')}</footer>`
  );
}
export function ending(g) {
  return (
    stepHeader('小芸這一面', '阿哲') +
    `<div class="scroll messages last">
    ${dialogue(g.page.start, { other: true })}
    <div class="gap"></div>${dialogue(g.page.later, { other: true })}
    </div><footer>${btn('again', '再看一次')}${next('reward', '取下票根')}</footer>`
  );
}

export function contents(g) {
  switch (g.view) {
    case 'phone':
      return phone(g);
    case 'console':
      return terminal(g);
    case 'press':
      return press(g);
    case 'bench':
      return bench(g);
    case 'printer':
      return g.printed ? terminal(g) : clueView(g);
    case 'book':
    case 'align':
    case 'window':
      return bookPage(g);
    case 'draft':
      return draft(g);
    case 'thread':
      return thread(g);
    case 'pull':
      return pull(g);
    case 'reverse':
      return reverse(g);
    case 'compare':
      return compare(g);
    case 'end':
      return ending(g);
    default:
      return clueView(g);
  }
}
