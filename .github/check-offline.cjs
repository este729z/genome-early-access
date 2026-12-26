'use strict';

const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const base = process.argv[2];

async function run() {
  assert(base && base.endsWith('/'), 'Supply the Pages URL ending in /');
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  const context = await browser.newContext({ serviceWorkers: 'allow' });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = [], documents = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => {
    if (r.request().isNavigationRequest() && r.frame() === page.mainFrame())
      documents.push({ url: r.url(), status: r.status(), worker: r.fromServiceWorker() });
  });
  const root = page.locator('#sentinelWorkspace');
  const tab = view => root.locator('[data-view="' + view + '"]');
  async function check(view) {
    const route = view === 'home' ? '#sentinel' : '#sentinel-' + view;
    await page.waitForURL(u => [base + route, base + 'index.html' + route].includes(u.href));
    await root.waitFor();
    await tab(view).and(root.locator('[aria-current="page"]')).waitFor();
  }
  try {
    assert.equal((await page.goto(base + '#mine')).status(), 200);
    if (new URL(base).protocol === 'http:')
      await page.evaluate(() => navigator.serviceWorker.register('./sw.js', { scope: './' }).then(() => true));
    await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated',
      null, { timeout: 60000 });
    documents.length = 0;
    await context.setOffline(true);
    // Full document loads, including both the old bookmark and its replacement.
    for (const [path, view] of [
      ['engineering.html#project', 'project'], ['engineering.html#data', 'data'],
      ['engineering.html#unknown', 'home'], ['engineering.html#home', 'home'],
      ['engineering.html', 'home'], ['engineering.html#bare', 'home'],
      ['index.html#sentinel-project', 'project']
    ]) {
      const before = documents.length;
      if (path.startsWith('index')) await page.goto('about:blank');
      await page.goto(base + path, { waitUntil: 'commit' });
      await check(view);
      const loads = documents.slice(before);
      assert.equal(loads.length, path.startsWith('engineering') ? 2 : 1, JSON.stringify(loads));
      assert(loads.every(r => r.status === 200 && r.worker), JSON.stringify(loads));
      console.log('Offline', path, '→', page.url(), loads.map(r => r.status));
    }
    const count = documents.length;
    for (const view of ['data', 'home', 'project']) {
      await tab(view).first().click();
      await check(view);
    }
    const hash = route => page.evaluate(value => { location.hash = value; }, route);
    await hash('mine');
    await page.locator('#choose').waitFor({ state: 'attached' });
    const name = 'temporary-private-sample.txt';
    await page.setInputFiles('#choose', { name, mimeType: 'text/plain', buffer: Buffer.from('Test only.') });
    const file = page.locator('#browse [data-own^="dxPick:"]').filter({ hasText: name });
    await file.waitFor();
    await hash('mine');
    await page.locator('#totals').waitFor();
    await hash('case-3');
    const enter = page.locator('a[href="#sentinel"], [data-to="sentinel"]').filter({ hasText: /Sentinel/i });
    await enter.first().waitFor();
    assert(!(await page.locator('body').innerText()).includes(name));
    await enter.first().click();
    await check('home');
    assert(!(await root.textContent()).includes(name));
    await hash('mine');
    await page.locator('#totals').waitFor();
    await hash('mine-explore');
    await file.waitFor();
    assert.equal(documents.length, count, 'In-app navigation reloaded the document');
    assert.deepEqual(errors, []);
    console.log('Offline tabs, demonstration isolation and personal file retention verified.');
  } catch (error) {
    console.error(page.url(), documents, errors);
    throw error;
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
