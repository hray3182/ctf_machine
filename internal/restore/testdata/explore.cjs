// Exercise side paths, touch controls, the phone archive and the shell chrome.
const { chromium } = require('../../app/testdata/node_modules/playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const url = process.argv[2],
  dir = process.env.CORNER_PREVIEW;

// Both modules bootstrap independently. Hold either script until the other
// side has actually finished starting.
async function bootOrder(browser, handsetFirst) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(7000);
  let resume;
  const gate = new Promise((resolve) => {
    resume = resolve;
  });
  try {
    await page.addInitScript(() => {
      window.addEventListener('message', (e) => {
        if (e.data?.type === 'phone-ready') window.handsetLoaded = true;
      });
    });
    await page.route(handsetFirst ? '**/main.js' : '**/phone/app.js', async (route) => {
      await gate;
      await route.continue();
    });
    const ready = page.goto(url + '/desk/');
    if (handsetFirst) {
      await page.waitForFunction(() => window.handsetLoaded);
      resume();
      await ready;
    }
    await page.locator('[data-act=begin]').click();
    await page.locator('#dock [data-open=phone]').click();
    await page.frameLocator('#handset').locator('.device').waitFor();
    resume();
    await ready;
  } finally {
    resume();
    await page.close();
  }
}

(async () => {
  const gl = !!process.env.CORNER_GL;
  const browser = await chromium.launch({
    args: gl ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] : ['--disable-webgl'],
  });
  const page = await browser.newPage({
    viewport: gl ? { width: 1366, height: 768 } : { width: 390, height: 844 },
    hasTouch: true,
    isMobile: !gl,
    deviceScaleFactor: 1,
  });
  const errors = [];
  page.setDefaultTimeout(gl ? 26000 : 9000);
  page.on('pageerror', (e) => errors.push(e.message));
  const hand = page.frameLocator('#handset'),
    mobile = hand.frameLocator('#small'),
    small = mobile.frameLocator('#frame'),
    web = page.frameLocator('#web'),
    view = web.frameLocator('#frame');
  const tap = (selector) => page.locator(selector).filter({ visible: true }).first().tap();
  const press = (s) => hand.locator(s).filter({ visible: true }).first().tap();
  const app = (name) => press('#dock [data-name=' + name + ']');
  const button = (a) => '[data-act=' + a + ']';
  const action = (a) => tap(button(a)),
    local = (a) => press(button(a));
  const marker = (a) => tap('[data-hit=' + a + ']');
  async function shot(name) {
    if (dir) {
      await page.waitForTimeout(gl ? 770 : 300);
      await page.screenshot({ path: path.join(dir, (gl ? 'room' : 'touch') + '-' + name + '.jpg') });
    }
  }
  try {
    if (!gl) {
      await bootOrder(browser, true);
      await bootOrder(browser, false);
    }
    await page.goto(url + '/desk/');
    await page.waitForSelector('[data-act=begin]:enabled');
    if (gl) await page.waitForSelector('body[data-scene=ready]');
    await action('begin');
    await marker('photos');
    await shot('board');
    await action('reverse');
    await shot('back');
    await action('front');
    await action('reverse');
    await action('august');
    // Phone starts locked with the 4-digit passcode from the admin draft; no chat DOM before unlock.
    await hand.locator('.passcode').waitFor();
    assert.equal(await hand.locator('#thread .entry').count(), 0);
    for (const d of '1234') await press('[data-act=pin][data-key="' + d + '"]');
    await hand.locator('.pin-msg.bad').filter({ hasText: '密碼不正確' }).waitFor();
    for (const d of '0404') await press('[data-act=pin][data-key="' + d + '"]');
    await hand.locator('#thread .entry.marked').filter({ hasText: '不然叫角落好了' }).waitFor();
    await local('dates');
    await press('[data-month="7"]');
    await shot('calendar');
    await press('[data-key="0729"]');
    await hand.locator('#dateChip').filter({ hasText: /7 月 29 日/ }).waitFor();
    await local('search');
    await hand.locator('#query').fill('7/29 19:02');
    await hand.locator('.hit').first().waitFor();
    await shot('search');
    await local('hit');
    await shot('hit');
    await local('done');
    await local('replay');
    await local('pause');
    await local('speed');
    await local('nextStep');
    await shot('replay');
    await local('playContext');
    await local('profile');
    await press('#overlay [data-name=calls]');
    await shot('calls');
    await press('.call-row');
    await local('home');
    await press('#home [data-act=lock]');
    await shot('lock');
    await local('unlock');
    await press('#home [data-name=album]');
    await press('#album [data-act=photo]');
    await local('zoom');
    await local('zoom');
    await local('previousPhoto');
    await local('context');
    await tap('#dock [data-open=desk]');
    await marker('note');
    assert.match(await page.locator('#case-note').innerText(), /backups/);
    await action('shell');
    await shot('backups');

    // Login through the simulated screen, then the real admin pages.
    await tap('#dock [data-open=desk]');
    await marker('monitor');
    await tap('[data-wp=site]');
    await web.locator('#path').fill('127.0.0.1:18791/corner-admin-2023/');
    await web.locator('#path').press('Enter');
    await view.locator('#user_login').fill('owen');
    await view.locator('#user_pass').fill('corner0815');
    await view.locator('#wp-submit').click();
    await page.locator('#pop .flag-card').waitFor();
    await action('dismiss');
    await tap('[data-wp=admin]');
    await page.frameLocator('#wp').locator('.admin-menu a[href="/wp-admin/posts"]').tap();
    assert.match(await page.frameLocator('#wp').locator('body').innerText(), /主機維修公告/);
    await page.frameLocator('#wp').locator('details.draft summary', { hasText: '密碼不要用生日' }).tap();
    assert.match(await page.frameLocator('#wp').locator('body').innerText(), /0404/);
    await shot('posts');

    // The site wrapper and navigation controls.
    await tap('[data-wp=site]');
    await web.locator('#path').fill('/post/note/');
    await web.locator('#path').press('Enter');
    await view.locator('h1').filter({ hasText: '主機維修公告' }).waitFor();
    await web.locator('#path').fill('/post/cat/');
    await web.locator('#path').press('Enter');
    await view.locator('body').filter({ hasText: '巷口' }).waitFor();
    await web.locator('[data-act=back]').tap();
    await web.locator('[data-act=reload]').tap();
    await shot('inspect');

    // Phone cross-link into the mobile site preview.
    await tap('#dock [data-open=phone]');
    await app('chat');
    await local('search');
    await hand.locator('#query').fill('轉貼');
    await hand.locator('.hit').filter({ hasText: '關係筆記' }).first().tap();
    await hand.locator('.entry.marked button.readshare').tap();
    await small.locator('article h1').filter({ hasText: '焦慮型' }).waitFor();
    await shot('shared');

    // Shell, completion and history.
    await tap('#dock [data-open=tower]');
    await tap('[data-pc=terminal]');
    await shot('host');
    const cmd = page.locator('#cmd');
    await cmd.fill('cat notes');
    await cmd.press('Tab');
    await page.waitForTimeout(900); console.log('TAB', JSON.stringify(await cmd.inputValue()), JSON.stringify(await page.locator('#lines').innerText()));
    await cmd.press('Enter');
    await page.locator('#lines pre').filter({ hasText: '備份' }).first().waitFor();
    await cmd.press('ArrowUp');
    assert.equal(await cmd.inputValue(), 'cat notes.md');
    await cmd.press('ArrowDown');
    assert.equal(await cmd.inputValue(), '');
    await cmd.fill('clear');
    await cmd.press('Enter');
    await tap('[data-pc=requests]');
    await page.locator('#try-path').fill('/api/internal/status');
    await page.locator('#try-send').tap();
    await page.locator('#try-out').getByText(/^401/).waitFor();
    await shot('request');
    await tap('#dock [data-open=desk]');
    await marker('printer');
    await shot('printer');
    await tap('#dock [data-open=desk]');
    await action('options');
    await action('how');
    await action('dismiss');
    await action('options');
    await action('objects');
    await tap('[data-object=photos]');
    await action('reverse');
    await tap('#dock [data-open=desk]');
    assert.deepEqual(errors, []);
    console.log('Touch, phone archive, site wrapper, shell and menus passed');
  } catch (err) {
    await shot('error');
    console.error(errors);
    throw err;
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
