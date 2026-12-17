const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function play(browser, mobile) {
  const context = await browser.newContext({
    baseURL: process.argv[2],
    viewport: mobile ? { width: 390, height: 844 } : { width: 1366, height: 768 },
    hasTouch: mobile, isMobile: mobile, locale: 'zh-TW', timezoneId: 'Asia/Taipei',
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', e => { if (e.type() === 'error') errors.push(e.text()); });
    page.on('dialog', dialog => dialog.accept());
    const loc = selector => page.locator(selector);
    const press = selector => mobile ? loc(selector).tap() : loc(selector).click();
    const check = async (selector, n) => {
      await loc(selector).first().waitFor({state: n ? 'attached' : 'detached'});
      assert.equal(await loc(selector).count(), n, selector);
    };
    const verify = async n => {
      await press('[data-num="' + n + '"]');
      await loc('[data-unlock="' + n + '"]').waitFor();
      assert(await loc('[data-num="' + n + '"]').isDisabled());
    };

    await page.goto('/');
    for (const id of ['help','progress','submit','chapter1','chapter2','chapter3']) {
      await press('.portal [data-dialog="' + id + '"]');
      await loc('#' + id + '[open]').waitFor();
      if (id === 'submit') {
        await loc('#flag-input').fill('incorrect');
        await press('#flag-form button');
        await loc('#flag-msg').filter({hasText:'對不上'}).waitFor();
      }
      if (id === 'chapter2' || id === 'chapter3') {
        await press('#' + id + ' .primary');
        await loc('#chapter1[open]').waitFor();
        await page.keyboard.press('Escape');
      } else {
        await press('#' + id + ' .close');
      }
      await check('dialog[open]', 0);
    }
    for (const active of [true,false]) {
      await press('[data-audio]');
      await loc('[data-audio][aria-pressed="' + active + '"]').waitFor();
    }
    await press('.hero .primary');
    await loc('#post-search').fill('插座');
    await check('.entry:visible', 1);
    await press('.entry:visible a');
    await check('.prose', 1);
    await press('.blog-head a[href="/wp-login.php"]');
    await press('[data-reveal]');
    await check('#user_pass[type="text"]', 1);

    await page.goto('/wp-admin/');
    await verify(1);
    await press('.latest h2 a');
    await check('.draft', 10);
    if (mobile) await loc('#draft-nav').selectOption('draft-1030');
    else await press('.draft-index [href="#draft-1030"]');
    await page.waitForURL('**#draft-1030');
    await press('.draft-list > a');
    for (let i = 0; i < 4; i++) await press('.browser-path .button');
    await press('.item[href*="item=snapshot"]');
    await verify(2);
    await press('#file-view .next .button[href]');
    await check('.photo', 17);
    await press('.photo:first-child');
    await press('.lightbox-next');
    await check('#zoom[src*="0722-popcorn"]', 1);
    await press('#lightbox .close');
    await press('[data-dialog="manifest"]');
    const ref = await loc('#pass').textContent();
    await press('#manifest .button[href]');
    await loc('#token').fill(ref);
    await press('.unlock button');
    await loc('.thread').waitFor();
    await page.reload();
    await check('.message', 978);
    await check('#days option', 67);
    await press('[data-find]');
    await loc('#message-search input').fill('晚安');
    await press('.next-hit');
    await check('.message.marked', 1);
    await press('.close-search');
    await loc('#days').selectOption('1018');
    await press('.archive-top nav a[href="/"]');
    await press('.hero .primary');
    await loc('.thread').waitFor();
    assert.equal(await loc('#days').inputValue(), '1018');
    if (mobile) await press('.view-tabs [data-view="log"]');
    await press('.record-row[data-at^="2023-08-30"]');
    await page.reload();
    await loc('.message.marked[data-day="0830"]').waitFor();
    assert.equal(await loc('#days').inputValue(), '0830');
    await press('[data-jump="last"]');
    await press('.thread-end');
    await verify(3);
    await press('[data-unlock="3"]');
    await press('.choices label:first-child');
    await press('#restore-form button');
    await loc('#restore-msg').filter({hasText:'8 月'}).waitFor();
    await press('.choices label:nth-child(2)');
    await press('#restore-form button');
    await loc('.ending').waitFor();
    await press('.wordmark');
    await press('[data-dialog="progress"]');
    await press('#transfer summary');
    const save = await loc('#blob').inputValue();
    assert.ok(save.length);
    await press('#reset');
    await loc('html[data-completed="0"]').waitFor({state:'attached'});
    await press('[data-dialog="progress"]');
    await press('#transfer summary');
    await loc('#blob').fill(save);
    await press('#import');
    await loc('html[data-restored="true"]').waitFor({state:'attached'});
    assert.deepEqual(errors, []);
    console.log(mobile ? 'Touch layout passed' : 'Desktop layout passed');
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    await play(browser, false);
    await play(browser, true);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
