// This test is not part of the downloadable kit. Read only the published
// article and the dates the player found in the messages.
const assert = require('node:assert/strict');

async function installSolution(dates) {
  const cards = Array.from(document.querySelectorAll('article'));
  const date = card => card.querySelector('time').dateTime.slice(5).replace('-', '');
  const paper = () =>
    dates.flatMap(day => {
      const card = cards.find(c => date(c) === day);
      return Array.from(card.querySelectorAll('data')).sort(
        (a, b) => Number(getComputedStyle(a).order) - Number(getComputedStyle(b).order)
      );
    });

  R03.paperBytes = () => Uint8Array.from(paper(), piece => Number(piece.value));
  R03.makeKey = async function (info) {
    const source = await crypto.subtle.importKey('raw', this.paperBytes(), 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: this.decode(this.job.salt),
        info: this.utf8.encode(info),
      },
      source,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  };
  R03.trace = records => {
    const table = new Map(records.map(row => [row.id, row]));
    const ordered = [];
    for (let id = 'START'; id;) {
      if (!table.has(id)) throw Error('Unexpected record in the plot');
      const row = table.get(id);
      ordered.push(row);
      table.delete(id);
      id = row.next;
    }
    if (table.size !== 0) throw Error('Disconnected plot');
    return ordered;
  };
  return R03.job.points;
}

async function runWebPress(page, dates) {
  const get = selector => page.locator(selector);
  const click = action =>
    get('[data-action="' + action + '"]:visible')
      .last()
      .click();
  assert.equal(await get('[data-action=bench]').count(), 0);
  await click('spec');
  assert.match(await get('dialog').innerText(), /HKDF-SHA-256/);
  assert.doesNotMatch(await get('dialog').innerText(), /START|getComputedStyle|sort\(/);
  await click('close');

  const nextPage = page.context().waitForEvent('page');
  await get('#proof button').click();
  const proof = await nextPage;
  await proof.waitForLoadState();
  await proof.waitForFunction(() => !!window.R03);
  assert.equal(new URL(proof.url()).pathname, '/proof');
  assert.equal(await proof.locator('article').count(), 3);
  assert.equal(await proof.locator('data').count(), 48);
  assert.equal(await proof.evaluate(() => document.body.scrollWidth <= innerWidth), true);
  assert.equal(await proof.evaluate(() => R03.job.reels), undefined);
  assert.equal(await proof.evaluate(installSolution, dates), 257);

  // The natural DOM order is deliberately wrong on the screen.
  const withoutPaper = await proof.evaluate(async () => {
    try {
      await R03.run();
      return 'unexpected success';
    } catch (err) {
      return err.name;
    }
  });
  assert.equal(withoutPaper, 'OperationError');
  await proof.emulateMedia({ media: 'print' });
  const actual = await proof.evaluate(() => Array.from(R03.paperBytes()));
  await proof.emulateMedia({ media: 'screen' });
  await proof.locator('[for=paper]').click();
  const preview = await proof.evaluate(() => Array.from(R03.paperBytes()));
  assert.deepEqual(actual, preview);
  assert.equal(actual.length, 48);
  const words = await proof.evaluate(() =>
    [...document.querySelectorAll('article')].map(card =>
      [...card.querySelectorAll('data')]
        .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
        .map(el => el.textContent)
        .join('')
    )
  );
  assert.deepEqual(words, ['要！焦糖的', '那就沒完沒了啊', '✅']);

  const bad = await proof.evaluate(async () => {
    const trace = R03.trace;
    R03.trace = rows => rows;
    try {
      return await R03.run();
    } finally {
      R03.trace = trace;
    }
  });
  await get('#reply').fill(bad);
  await click('send-job');
  await get('#notice:visible').filter({ hasText: '沒有接上' }).waitFor();
  await get('#reply').fill('');
  const nextDownload = proof.waitForEvent('download');
  await proof.locator('#tryprint').click();
  const file = await nextDownload;
  assert.equal(file.suggestedFilename(), 'reply.jwe');
  const stream = await file.createReadStream();
  const parts = [];
  for await (const part of stream) parts.push(part);
  const buffer = Buffer.concat(parts);
  assert(buffer.length > 4096);
  const compact = buffer.toString('ascii');
  const tag = compact.split('.');
  assert.equal(tag.length, 5);
  tag[4] = (tag[4][0] === 'A' ? 'B' : 'A') + tag[4].slice(1);
  await get('#reply').fill(tag.join('.'));
  await click('send-job');
  await get('#notice:visible').filter({ hasText: '驗證失敗' }).waitFor();
  await get('#reply').fill('');
  await get('#replyFile').setInputFiles({ name: 'reply.jwe', mimeType: 'application/jose', buffer });
  await page.waitForFunction(() => document.getElementById('reply').value.length > 4096);
  await page.reload();
  await get('#reply').waitFor();
  assert.equal(await get('#reply').inputValue(), compact);
  await proof.close();
  await click('send-job');
  return compact;
}

module.exports = { installSolution, runWebPress };
