const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('node:fs/promises');

const baseURL = process.argv[2];
const stamp = s => Date.parse('2023-' + s.replace('/', '-').replace(' ', 'T') + 'Z') / 60000;
const format = n => new Date(n * 60000).toISOString().slice(5, 16).replace('T', ' ');

async function play(mobile) {
  const browser = await chromium.launch({
    headless: true,
    args: mobile ? ['--disable-webgl'] : ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  try {
    const ctx = await browser.newContext({
      baseURL,
      locale: 'zh-TW',
      timezoneId: 'Asia/Taipei',
      reducedMotion: 'reduce',
      viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 800 },
      hasTouch: mobile,
      isMobile: mobile,
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(16500);
    const problems = [];
    page.on('pageerror', e => problems.push(e.message));
    page.on('response', resp => {
      if (resp.status() >= 400) problems.push(resp.status() + ' ' + resp.url());
    });
    page.on('request', req => {
      if (req.url().startsWith('http') && !req.url().startsWith(baseURL + '/'))
        problems.push('Unexpected external dependency');
    });
    page.on('console', m => {
      if (m.type() === 'error') problems.push(m.text());
    });
    page.on('dialog', d => d.accept());
    const loc = s => page.locator(s);
    const press = async s => (mobile ? loc(s).tap() : loc(s).click());
    const wait = s => loc(s).waitFor({ state: 'visible' });
    const fits = async () =>
      assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1), 'horizontal overflow');
    const getFile = async selector => {
      const [dl] = await Promise.all([page.waitForEvent('download'), press(selector)]);
      return fs.readFile(await dl.path(), 'utf8');
    };
    const checkPart = async n => {
      await wait('#solved[open]');
      assert.equal(await loc('html').getAttribute('data-completed'), String(n));
      assert.equal(await loc('.awards code').count(), n);
      assert(await loc('#solved .reward').evaluate(el => /^FLAG\{[A-Z0-9]+\}$/.test(el.textContent)));
      await press('#solved a.primary');
    };
    const wrong = async () => {
      await press('#flag-form button');
      await loc('#flag-msg').filter({ hasText: '對不上' }).waitFor();
      assert(await loc('#flag-form button').isEnabled());
      await press('#submit .close');
    };
    await page.goto('/');
    await wait('html[data-edition=challenge]');
    await fits();
    for (const id of ['help', 'progress', 'submit', 'chapter1', 'chapter2', 'chapter3']) {
      await press('.portal [data-dialog="' + id + '"]');
      await wait('#' + id + '[open]');
      await press('#' + id + ' .close');
    }
    await press('.hero .primary');
    await wait('#proof-R82');
    await fits();
    await press('[data-dialog=hints]');
    await press('#hints details:nth-of-type(3) summary');
    await wait('#hints details:nth-of-type(3) p');
    await press('#hints .close');
    const notes = await getFile('[data-download=revisions]');
    assert.equal(notes.match(/修改前/g).length, 6);
    await press('.assignment [data-dialog=submit]');
    await loc('#flag-input').fill('incorrect');
    await wrong();
    await press('.assignment a[href="/site/"]');
    await loc('#post-search').fill('相片');
    assert((await loc('.entry:visible').count()) > 0);
    await loc('#post-search').fill('');
    const dates = [];
    for (const slug of ['about', 'cat-404']) {
      await press('.entry a[href="/site/post/' + slug + '"]');
      dates.push((await loc('.reading .byline time').textContent()).replaceAll('-', '/'));
      await press('.post-nav a[href="/site/"]');
    }
    await press('.blog-head a[href="/wp-admin/"]');
    await press('[data-edit=right]');
    await press('[data-edit=undo]');
    assert.equal(await loc('.edit-left').textContent(), '');
    let removed = '';
    // Replay the two tapes on the actual keyboard and on-screen controls.
    for (const day of dates.sort()) {
      const id = await loc('.proof[data-date="' + day + '"]').getAttribute('data-id');
      await press('[data-rev=' + id + ']');
      const panel = '#proof-' + id;
      const keys = await loc(panel + ' kbd').allTextContents();
      await loc('.play-line').focus();
      for (const key of keys) {
        const dir = key.startsWith('→') ? 'right' : key.startsWith('←') ? 'left' : key.toLowerCase();
        const count = /^\D\d+$/.test(key) ? Number(key.slice(1)) : 1;
        if (key === 'BS') removed += (await loc('.edit-left').textContent()).at(-1);
        if (key === 'DEL') removed += (await loc('.edit-right').textContent()).at(0);
        for (let i = 0; i < count; i++) {
          if (mobile) await press('[data-edit=' + dir + ']');
          else
            await page.keyboard.press(
              {
                home: 'Home',
                end: 'End',
                left: 'ArrowLeft',
                right: 'ArrowRight',
                del: 'Delete',
                bs: 'Backspace',
              }[dir]
            );
        }
      }
      assert(
        (await loc('.play-line').textContent()) === (await loc(panel + ' .after code').textContent()),
        'revision does not match'
      );
    }
    assert.equal(removed.length, 10);
    await loc('.pad textarea').fill('test note');
    await page.reload();
    assert.equal(await loc('.pad textarea').inputValue(), 'test note');
    await press('#wpadminbar [data-dialog=submit]');
    await loc('#flag-input').fill(removed.toLowerCase());
    await press('#flag-form button');
    await checkPart(1);
    console.log('Editor solved from article dates and keystrokes.');

    const room = async () => {
      await wait(mobile ? 'body[data-scene=still]' : 'body[data-scene=ready]');
      assert.equal(await loc('.spot:visible').count(), 6);
      await fits();
    };
    await room();
    await press('.spot[data-object=note]');
    await press('#note a');
    const article = loc('.draft').filter({ hasText: '修 bug 前先設鬧鐘' });
    assert((await article.textContent()).includes('六點半'));
    const posted = (await article.locator('time').textContent()).slice(5, 10);
    const scheduled = format(stamp(posted + ' 18:30') + 7 * 1440).replace('-', '/');
    await press('.admin-menu a[href="/room"]');
    await room();
    await press('.spot[data-object=sample]');
    const proof = (await loc('#sample pre').innerText())
      .trim()
      .split('\n')
      .map(s => s.replaceAll(' ', ''));
    assert.equal(proof.length, 6);
    await press('#sample .close');
    await press('[data-dialog=items]');
    await press('#items [data-object=printer]');
    await press('#printer [data-close].secondary');
    if (!mobile) {
      // Click the case, independent of HTML markers. The pointer lands on a
      // raycast hit volume in the WebGL scene.
      const tower = await loc('.spot[data-object=tower]').boundingBox();
      await press('.toggle-spots');
      await page.mouse.click(tower.x + 28, tower.y + 31);
    } else await press('.spot[data-object=tower]');
    await wait('#terminal[open]');
    await press('.open-notes');
    await wait('#evidence [data-found=sample]');
    await press('[data-hide-notes]');
    const send = async command => {
      await loc('#command').fill(command);
      if (mobile) await press('#command-line button');
      else await loc('#command').press('Enter');
    };
    await send('help weave');
    await send('weave A1+ A2+ A3+');
    await wait('#screen .mistake');
    await send('ls');
    const batch = (await loc('#screen pre').last().textContent())
      .split('\n')
      .find(row => row.includes(scheduled))
      .split(/\s/)[0];
    await send('load test');
    const reels = (await loc('#screen pre').last().textContent())
      .split('\n')
      .slice(-3)
      .map(row => row.replace(/\s/g, ''));
    const wiring = Array.from(proof[0], (symbol, i) => {
      const reel = reels.find(row => row.slice(1).includes(symbol));
      const start = reel.slice(1).indexOf(symbol);
      const next = reel.slice(1).indexOf(proof[1][i]);
      return reel[0] + (start + 1) + ((next - start + 6) % 6 === 1 ? '+' : '-');
    });
    await send('weave A1+ A2+ C3+');
    assert((await loc('#screen .mistake').last().textContent()).includes('同一卷'));
    const weave = 'weave ' + wiring.join(' ');
    await send(weave);
    assert((await loc('#screen .printed').last().textContent()) === proof.join(' '), 'sample mismatch');
    await send('exit');
    await page.reload();
    await room();
    await press('.spot[data-object=tower]');
    await wait('#screen .printed');
    await send('load ' + batch);
    await send('weave A1+ B1+ C1+');
    await press('[data-fill-flag]');
    await wrong();
    await wait('#terminal[open]');
    await send(weave);
    await press('[data-fill-flag]');
    await press('#flag-form button');
    await checkPart(2);
    console.log('Desk solved using the draft, test print and simulated terminal.');
    await press('button[data-view=slips]');
    await wait('.sync-strip');
    await fits();
    const logFile = await getFile('[data-download=slips]');
    assert(logFile.includes('部署紀錄') && logFile.includes('校時測試'));
    const calibration = await loc('.sync-strip span').textContent();
    const printed = stamp(await loc('.sync-strip time').textContent());
    await press('button[data-view=log]');
    const matching = loc('.record-row').filter({ hasText: calibration });
    const skew = printed - stamp(await matching.locator('time').textContent());
    assert(Number.isInteger(skew), 'clock cannot be calibrated');
    const deployments = await loc('.record-row.deploy time').allTextContents();
    await press('.record [data-log-end]');
    await press('[data-open-slips]');
    await press('.slip-guide summary');
    const ids = await loc('[data-slip]').evaluateAll(list => list.map(b => b.dataset.slip));
    assert.equal(ids.length, 6);
    const chosen = [];
    if (mobile) await press('button[data-view=thread]');
    await press('[data-find]');
    for (const id of ids) {
      await press('button[data-view=slips]');
      await press('[data-slip=' + id + ']');
      const ticket = loc('#slip-' + id);
      const received = stamp(await ticket.locator('time').textContent()) - skew;
      if (mobile) await press('button[data-view=thread]');
      await loc('#message-search input').fill(format(received).replace('-', '/'));
      // A forwarded post and a typed message can share a minute.
      if (await loc('.message.marked .share').isVisible()) await press('#message-search .next-hit');
      await wait('.message.marked.her .words');
      const reply = await loc('.message.marked').evaluate(row => {
        let el = row.nextElementSibling;
        while (el && !el.matches('.message.me:has(.words)')) el = el.nextElementSibling;
        return el?.dataset.time.slice(5);
      });
      const update = deployments.find(s => s.slice(0, 5) === reply.slice(0, 5));
      assert(update, 'missing deployment for reply date');
      const delay = stamp(reply) - received;
      const mark = (delay + Number(update.slice(-2))) % 12;
      if (mobile) await press('button[data-view=slips]');
      const cell = ticket.locator('[data-cell]').nth(mark);
      await cell.click();
      const pair = await loc('[data-slip=' + id + '] span').textContent();
      assert.equal(pair.length, 2);
      assert(!pair.includes('·'));
      chosen.push({ received, delay, pair });
    }
    assert(
      chosen.some(s => s.delay > 60),
      'midnight case was skipped'
    );
    await loc('.slip-book textarea').fill('clock checked');
    await page.reload();
    await press('button[data-view=slips]');
    assert.equal(await loc('.slip-book textarea').inputValue(), 'clock checked');
    assert.equal(await loc('[data-cell][aria-pressed=true]').count(), 6);
    await press('.log-tools [data-dialog=submit]');
    await loc('#flag-input').fill(chosen.map(s => s.pair).join(''));
    await wrong();
    await press('.log-tools [data-dialog=submit]');
    await loc('#flag-input').fill(
      'FLAG{' +
        chosen
          .sort((a, b) => a.received - b.received)
          .map(s => s.pair)
          .join(' ') +
        '}'
    );
    await press('#flag-form button');
    await checkPart(3);
    console.log('All six dials solved from the rendered messages and site log.');
    await wait('#restore-form');
    await fits();
    await press('[value="0828-cat.webp"]');
    await press('#restore-form button');
    await loc('#restore-msg').filter({ hasText: '首頁' }).waitFor();
    await press('[value="0815-cafe-corner.webp"]');
    await press('#restore-form button');
    await wait('.ending-foot');
    await press('.ending-foot a[href="/internal"]');
    await press('.archive-top a[href="/wp-admin/upload.php"]');
    await press('.photo:first-child');
    await press('.lightbox-next');
    await press('.lightbox .see-message');
    await wait('.message.marked');
    await press('.archive-top nav a[href="/"]');
    await press('[data-dialog=progress]');
    await press('#transfer summary');
    const saved = await getFile('#download');
    assert(JSON.parse(saved).p);
    await press('#undo');
    await wait('html[data-restored=false][data-completed="3"]');
    await press('[data-dialog=progress]');
    await press('#reset');
    await wait('html[data-completed="0"]');
    assert(await page.evaluate(() => !Object.keys(localStorage).some(k => k.startsWith('corner.desk.'))));
    await press('[data-dialog=progress]');
    await press('#transfer summary');
    await loc('#blob').fill(saved);
    await press('#import');
    await wait('html[data-restored=true]');
    await press('.hero .primary');
    await wait('.ending-foot');
    assert.deepEqual(problems, []);
    console.log(
      (mobile ? 'Touch / no WebGL' : 'Mouse / WebGL 2') + ' — ending, album and save operations passed.'
    );
  } finally {
    await browser.close();
  }
}
(async () => {
  if (process.argv[3] !== 'touch') await play(false);
  if (process.argv[3] !== 'mouse') await play(true);
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
