// Exercise both versions of the desk through the controls seen by players.
const assert = require('node:assert/strict');
const { chromium } = require('../../app/testdata/node_modules/playwright');

const { runWebPress } = require('./web.cjs');
const { createHash } = require('node:crypto');

async function solve(still, web) {
  const args = still ? ['--disable-webgl'] : ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'];
  const browser = await chromium.launch({ args });
  const errors = [];
  try {
    const page = await browser.newPage({
      viewport: still ? { width: 320, height: 568 } : { width: 1200, height: 760 },
      isMobile: still,
      hasTouch: still,
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(22000);
    page.on('pageerror', err => errors.push(err.message));
    page.on('requestfailed', req => {
      if (!req.failure()?.errorText?.includes('ABORTED')) errors.push(req.url());
    });
    const $ = sel => page.locator(sel);
    const action = name => $('[data-action="' + name + '"]:visible').last();
    const click = name => action(name).click();
    const item = name => $('[data-item="' + name + '"]').click();
    const at = view => page.waitForSelector('body[data-view="' + view + '"]', { state: 'attached' });
    const notice = text => $('#notice:visible').filter({ hasText: text }).waitFor();
    const shell = async text => {
      await $('#cmd').fill(text);
      await $('#cmd').press('Enter');
    };
    // Play the WebGL run without hints. On the phone, exhaust every topic.
    const hints = async count => {
      if (!still) return;
      await click('hint');
      const lines = $('#modal .prose p');
      assert.equal(await lines.count(), 1);
      if (count === 2) await click('more');
      assert.equal(await lines.count(), count);
      assert.equal(await action('more').count(), 0);
      assert.doesNotMatch(
        await $('#modal').innerText(),
        /七月|九月|072[29]|0913|出紙口|咖啡杯|佈告欄|捷運站|學校門口|電影院|開了|我到家了|加班|START|next|R03\//
      );
      await click('close');
    };
    await page.goto(process.argv[2] + (web ? '' : '/?mode=story'));
    await page.waitForSelector('body[data-scene="' + (still ? 'still' : 'live') + '"]', { state: 'attached' });
    assert.equal(await $('body').getAttribute('data-edition'), web ? 'web' : 'story');
    // The opening booklet covers the desk until the player picks a starting view.
    await $('#modal .opening [data-action=close]').click();
    await click('sound');
    await click('sound');
    await hints(2);
    await item('phone');
    const opening = await $('.words').allTextContents();
    assert.equal(opening.length, 6);
    await click('book');
    await item('4');
    await click('guess');
    await at('desk');
    assert.equal(await $('.object.lead').count(), 0);
    assert.equal(await $('.count').innerText(), '0 / 3');
    await hints(2);
    if (still) {
      await click('hint');
      assert.equal(await $('#modal .prose p').count(), 1);
      await click('close');
    }
    const missing = async count => {
      assert.equal(await $('.record.missing').count(), count);
      assert.equal(await $('.record.missing:is(button),.record.missing button').count(), 0);
    };
    await item('tower');
    await shell('ls');
    await missing(3);
    assert.doesNotMatch(await $('#panel').innerText(), /出紙口|杯墊|佈告欄|反方向|週三|打呼/);
    await click('desk');
    await item('note');
    await missing(3);
    assert.equal(await $('button.record').count(), 0);
    assert.doesNotMatch(await $('#panel').innerText(), /出紙口|杯|佈告欄|照片|印表機/);
    await click('desk');
    await item('printer');
    await missing(2);
    await click('desk');
    await item('cup');
    await click('lift');
    await missing(1);
    await click('desk');
    assert.equal(await $('.count').innerText(), '2 / 3');
    await click('objects');
    await click('photos');
    await missing(0);
    await click('search');
    const dates = [];
    const meetings = ['捷運站', '學校門口', '電影院'];
    for (const [i, term] of ['住反方向', '第一個週三', '有打呼'].entries()) {
      await $('#search').fill(term);
      assert.equal(await $('.result').count(), 1);
      await click('match');
      assert.match(await $('.messages').innerText(), new RegExp(meetings[i]));
      dates.push((await $('.date').innerText()).replace(/\D/g, '').slice(-4));
      if (i < 2) await click('search');
    }
    await click('tower');
    await shell('help');
    await shell('print ' + [...dates].sort().join(' '));
    await $('#log').getByText('日期對不上', { exact: false }).waitFor();
    await $('#cmd').press('ArrowUp');
    assert.match(await $('#cmd').inputValue(), /^print /);
    await shell('print ' + dates.join(' '));
    await at('press');
    if (web && still) {
      const layout = await $('.proof-label code').innerText();
      await click('menu');
      await click('edition');
      await page.waitForSelector('body[data-edition="story"][data-stage="read"]', { state: 'attached' });
      await $('#modal .opening [data-action=phone]').click();
      await click('menu');
      await click('edition');
      await page.waitForSelector('body[data-edition="web"][data-view="press"]', { state: 'attached' });
      assert.equal(await $('.proof-label code').innerText(), layout);
    }
    await hints(2);
    assert.doesNotMatch(await $('#panel').innerText(), /START|next/);
    const kit = page.waitForEvent('download');
    await click('kit');
    assert.equal((await kit).suggestedFilename(), 'corner-R03.zip');
    let receipt;
    if (web) {
      const compact = await runWebPress(page, dates);
      receipt = createHash('sha256').update(compact).digest('hex').slice(0, 16).toUpperCase();
    } else {
      await click('bench');
      await click('spec');
      const contexts = await $('dialog td code').allTextContents();
      assert.doesNotMatch(await $('dialog').innerText(), /START/);
      assert.deepEqual(contexts, ['R03/read', 'R03/print']);
      await click('close');
      for (const d of dates) await $('.reel[data-date="' + d + '"]').click();
      await $('#info').fill(contexts[1]);
      await click('sample');
      await notice('GCM');
      await $('#info').fill(contexts[0]);
      await click('sample');
      await page.getByText('✓　R-03 READY').waitFor();
      await click('unseal');
      await $('#order').waitFor();
      assert.doesNotMatch(await $('.work > p').first().innerText(), /START|next/);
      assert.doesNotMatch((await $('#order').getAttribute('placeholder')) || '', /START/);
      const table = await $('button.csvrow').evaluateAll(rows =>
        rows.map(row => [row.children[0].textContent, row.children[1].textContent])
      );
      const index = new Map(table);
      const order = [];
      for (let id = 'START'; id; id = index.get(id)) {
        assert(index.has(id) && !order.includes(id));
        order.push(id);
      }
      assert.equal(order.length, index.size);
      // A valid envelope with scrambled data must still fail the plot check.
      if (still) {
        await $('#order').fill(table.map(r => r[0]).join(' '));
        await $('#info').fill(contexts[1]);
        await click('seal');
        await click('send-job');
        await notice('沒有接上');
        assert.doesNotMatch(await $('#notice').innerText(), /START|next/);
        await click('bench');
        await click('empty');
        for (const id of order) await $('[data-row="' + id + '"]').click();
        assert.equal(await $('#order').inputValue(), order.join(' '));
      } else {
        await $('#order').fill(order.join(' '));
        await $('#info').fill(contexts[1]);
      }
      await click('seal');
      await at('press');
      const output = page.waitForEvent('download');
      await click('save-job');
      const file = await output;
      assert.equal(file.suggestedFilename(), 'reply.jwe');
      const signed = await $('#reply').inputValue();
      assert.equal(signed.split('.').length, 5);
      const fields = signed.split('.');
      fields[4] = (fields[4][0] === 'A' ? 'B' : 'A') + fields[4].slice(1);
      await $('#reply').fill(fields.join('.'));
      await click('send-job');
      await notice('驗證失敗');
      await $('#reply').fill('');
      const fileChooser = page.waitForEvent('filechooser');
      await click('import-job');
      const chooser = await fileChooser;
      const stream = await file.createReadStream(),
        chunks = [];
      for await (const chunk of stream) chunks.push(chunk);
      await chooser.setFiles({ name: 'reply.jwe', mimeType: 'application/jose', buffer: Buffer.concat(chunks) });
      await page.waitForFunction(() => document.querySelector('#reply')?.value.length > 0);
      await click('send-job');
    }
    await at('printer');
    assert.equal(await $('.imprint circle').count(), web ? 257 : 15);
    await click('book');
    await hints(2);
    await click('stamp');
    await notice('還沒對齊');
    await click('flip');
    await click('down');
    await click('search');
    assert.equal(await $('#search').inputValue(), '有打呼');
    await click('book');
    if (still) {
      await page.reload();
      await at('align');
    }
    await page.keyboard.press('ArrowRight');
    for (let i = 0; i < 3; i++) await click('turn');
    for (let i = 0; i < 3; i++)
      assert.match(await $('[data-pin="' + i + '"]').innerText(), new RegExp(meetings[i]));
    await click('stamp');
    await notice('紙人的位置');
    await item('9');
    await click('stamp');
    await at('window');
    await hints(1);
    await click('draft');
    await click('thread');
    await at('thread');
    await hints(2);
    assert.doesNotMatch(await $('.instructions').innerText(), /位置分享|開了|到家/);
    const pick = text =>
      $('.words')
        .filter({ hasText: new RegExp('^' + text + '$') })
        .click();
    await pick('好');
    await pick('我到家了');
    await click('attach');
    await notice('對不上');
    assert.doesNotMatch(await $('#notice').innerText(), /位置分享|開了|到家/);
    await pick('開了');
    await pick('我到家了');
    await click('attach');
    await at('pull');
    await hints(1);
    async function drag() {
      const rect = await $('#viewport').boundingBox();
      const y = rect.height * 0.84;
      await page.mouse.move(rect.width * 0.21, y);
      await page.mouse.down();
      await page.mouse.move(rect.width * 0.78, y, { steps: 4 });
      await page.mouse.up();
    }
    if (still) await $('#handle').press('End');
    else await drag();
    await click('reverse');
    await at('reverse');
    await hints(1);
    assert.equal(await $('.words').count(), 4);
    assert.equal(await $('.halo').evaluate(n => n.style.opacity), '0');
    if (still) await drag();
    else await $('#handle').press('End');
    assert.deepEqual(await $('.words').allTextContents(), opening);
    await click('finish');
    await at('compare');
    await hints(2);
    assert.doesNotMatch(await $('#panel').innerText(), /加班/);
    await click('back-side');
    await at('reverse');
    assert.deepEqual(await $('.words').allTextContents(), opening);
    await click('finish');
    await at('compare');
    await $('#pair').fill('今天');
    await $('#pair').press('Enter');
    await action('link').waitFor();
    await click('link');
    await notice('別的事');
    await $('#pair').fill(opening[2].slice(-2));
    await $('#pair').press('Enter');
    await $('#answers .result:only-of-type').waitFor();
    await click('link');
    await at('end');
    await hints(1);
    assert.equal(await $('.words').count(), 8);
    await click('reward');
    assert.match(await $('.final-ticket code').innerText(), /^FLAG\{/);
    if (web) assert.equal(await $('.final-ticket code').innerText(), 'FLAG{R03_WEB_' + receipt + '}');
    const ticket = page.waitForEvent('download');
    await click('download');
    assert.equal((await ticket).suggestedFilename(), 'corner-1951.png');
    await page.reload();
    await at('end');
    await click('menu');
    await click('restart');
    await click('restart-confirm');
    await at('desk');
    assert.equal(await $('body').getAttribute('data-stage'), 'read');
    await $('#modal .opening [data-action=close]').click();
    if (web && still) {
      await click('menu');
      await click('edition');
      await page.waitForSelector('body[data-edition="story"][data-view="phone"]', { state: 'attached' });
    }
    assert.deepEqual(errors, []);
    console.log(web ? 'Web edition' : 'Story edition', still ? 'Phone fallback passed' : 'WebGL desk passed');
  } finally {
    await browser.close();
  }
}
solve(true, true)
  .then(() => solve(true, false))
  .then(() => solve(false, true))
  .then(() => solve(false, false))
  .catch(err => {
    console.error(err);
    process.exitCode = 1;
  });
