'use strict';

// CHROME=/path/to/chrome node .github/check-sentinel.cjs http://localhost:8080/
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const { once } = require('node:events');
const preview = process.argv[2];
const offline = process.env.CHECK_SENTINEL_OFFLINE === '1';
const hash = view => view === 'home' ? '#sentinel' : '#sentinel-' + view;
const sources = {docs:['R01','R02','R03'], nas:['R04','R05','R06'], archive:['R07','R08','R09'], ops:['R10','R11','R12']};
const records = Object.values(sources).flat();
const questions = {
  hold: ['project', 'R04 R05 R07 R03 R02 R10'],
  approval: ['radar', 'R07 R03 R01'],
  measurement: ['atlas', 'R04 R05 R08'],
  ai: ['ai', 'R09 R04 R05 R12'],
  owners: ['project', 'R06 R03 R01 R10']
};

// Chrome can give a worker network access even when the tab is emulating offline.
// Warm a private loopback mirror and physically close it before loading the first test route.
async function disconnectedAudit(browser, width, height) {
  const source = new URL(preview);
  assert(['localhost','127.0.0.1'].includes(source.hostname) && source.protocol === 'http:',
    'Use a local HTTP preview for the disconnected audit');
  const server = createServer(async (req,res) => {
    try {
      const file = new URL(req.url.slice(1), source);
      if (req.method !== 'GET' || file.origin !== source.origin || !file.pathname.startsWith(source.pathname))
        return res.writeHead(404).end();
      const response = await fetch(file,{redirect:'error'});
      const body = Buffer.from(await response.arrayBuffer());
      res.writeHead(response.status, {'Content-Type':response.headers.get('content-type') || 'application/octet-stream'});
      res.end(body);
    } catch (error) {
      console.error('Preview mirror',error.message);
      res.writeHead(502).end();
    }
  });
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const disconnect = () => {
    if (!server.listening) return;
    server.close();
    server.closeAllConnections();
    assert.equal(server.listening,false);
    console.log('Disconnected test origin', width);
  };
  try {
    await audit(browser,width,height,'http://127.0.0.1:' + server.address().port + '/',disconnect);
  } finally {
    disconnect();
  }
}

async function audit(browser, width, height, base=preview, disconnect) {
  const context = await browser.newContext({viewport:{width,height}, hasTouch:width < 600,
    serviceWorkers:offline ? 'allow' : 'block', acceptDownloads:true, reducedMotion:'reduce'});
  if (offline) {
    // Prepare once per fresh profile. The page being tested never opens while online.
    const setup = await context.newPage();
    await setup.goto(base + '#mine');
    if (new URL(base).protocol === 'http:') {
      await setup.evaluate(() => navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(() => true));
    }
    await setup.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated',
      null, {timeout:60000});
    await setup.close();
    disconnect();
    await context.setOffline(true);
  }
  const page = await context.newPage();
  async function offlineLoad(route, first=false) {
    const response = first ? await page.goto(base + route) : await page.reload();
    assert.ok(response?.fromServiceWorker() && response.status() === 200, 'Missing cached document ' + route);
    assert.equal(page.url(), base + route);
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    console.log('Verified offline', width, route, first ? 'cold start' : 'reload');
  }
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Test the clipboard contract and denied-permission path without changing the host clipboard.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {configurable:true, value:{
      async writeText(text) {
        if (window.denyCopy) throw new DOMException('Denied', 'NotAllowedError');
        window.copiedReference = text;
      }
    }});
  });
  const workspace = page.locator('main #sentinelWorkspace');
  const tab = view => workspace.locator('#sentinelNav [data-view="' + view + '"]');
  const dialog = page.locator('#drawer');
  const entry = page.locator('main a, main button').filter({hasText:/Reconstruct Sentinel/i});
  const scope = selector => workspace.locator('#sentinelView').locator(selector);
  const ids = (locator, key) => locator.evaluateAll((els,k) => els.map(el => el.dataset[k]),key);
  const source = scope('select');
  const rows = scope('tbody [data-evidence]');
  let phase = 'entry', opened = 0;
  const covered = new Set();
  function start(label) {
    phase = label;
    console.log('Sentinel', width, label);
  }
  async function fit() {
    const overflow = await workspace.evaluate(root =>
      [document.documentElement,root.closest('main'),root].map(e => e.scrollWidth - e.clientWidth));
    assert.ok(overflow.every(n => n <= 2), 'Overflow at ' + page.url() + ' (document, main, project): ' + overflow);
  }
  async function check(view) {
    await page.waitForURL(base + hash(view));
    await tab(view).and(page.locator('[aria-current="page"]')).waitFor();
    assert.equal(await workspace.locator('#sentinelNav [aria-current="page"]').count(), 1);
    assert.equal(await workspace.locator('.sn-project-header h1').count(), 1);
    assert.equal(await page.locator('#gnav [data-nav="cases"][aria-current="page"]').count(), 1);
    assert.equal(await page.locator('dialog[open]').count(), 0);
    await fit();
  }
  async function open(view) {
    assert.equal(await tab(view).getAttribute('href'), hash(view));
    await tab(view).click();
    await check(view);
  }
  async function inspect(trigger) {
    const id = await trigger.getAttribute('data-evidence');
    assert.ok(records.includes(id), 'Unknown evidence ' + id);
    await trigger.click();
    await dialog.waitFor();
    assert.equal(await page.locator('dialog[open]').count(), 1);
    assert.ok((await dialog.innerText()).includes(id), id);
    const ref = await dialog.locator('code').innerText();
    assert.ok(ref.startsWith('demo:' + id + ':'), ref);
    assert.equal(await dialog.locator('[data-copy]').getAttribute('data-copy'), ref);
    assert.ok((await dialog.locator('blockquote').innerText()).length > 0);
    if (id === 'R05') {
      assert.equal(await dialog.locator('tbody tr').count(), 3);
      assert.match(await dialog.locator('tbody tr').last().innerText(), /211 ms\s+200 ms\s+FAIL/);
    }
    covered.add(id);
    opened++;
    return ref;
  }
  async function dismiss(trigger, escape=false) {
    if (escape) await page.keyboard.press('Escape');
    else await dialog.locator('[data-action="close"]').first().click();
    await dialog.waitFor({state:'hidden'});
    await trigger.and(page.locator(':focus')).waitFor({state:'attached'});
  }
  async function citations() {
    const all = scope('[data-evidence]');
    const count = await all.count();
    assert.ok(count > 0, 'Expected citations at ' + page.url());
    for (let i=0; i<count; i++) {
      const trigger = all.nth(i);
      await inspect(trigger);
      await dismiss(trigger, i % 2 === 1);
    }
  }
  async function verifyAnswer(key) {
    const [next, refs] = questions[key];
    await scope('button[data-view]').last().waitFor();
    assert.equal(await scope('button[data-view]').last().getAttribute('data-view'), next);
    assert.deepEqual(await ids(scope('.question-evidence [data-evidence]'),'evidence'), refs.split(' '), key);
  }
  async function answer(button) {
    const key = await button.getAttribute('data-ask');
    await button.click();
    await check('ask');
    await verifyAnswer(key);
  }
  // Walk every secondary action, including repeated labels in different cards.
  async function actions(view) {
    const buttons = scope('button[data-view],button[data-ask]');
    const count = await buttons.count();
    assert.ok(count > 0);
    for (let i=0; i<count; i++) {
      const button = buttons.nth(i);
      const target = await button.getAttribute('data-view');
      if (target) { await button.click(); await check(target); }
      else await answer(button);
      await open(view);
    }
  }
  try {
    if (offline) {
      await offlineLoad('#sentinel', true);
      await check('home');
      for (const view of ['home','project','ask','radar','atlas','ai','data']) {
        await open(view);
        await offlineLoad(hash(view));
        await check(view);
        await scope('button').first().waitFor();
      }
    }
    await page.goto(base + '#case-3');
    if (offline) await offlineLoad('#case-3');
    await entry.waitFor();
    await page.evaluate(() => document.fonts.ready);
    await entry.click();
    await check('home');
    assert.equal(await workspace.locator('#sentinelNav [data-view]').count(), 7);
    assert.equal(page.context().pages().length, 1);
    await page.goBack();
    await entry.waitFor();
    await page.goForward();
    await check('home');
    const about = workspace.locator('[data-action="about"]');
    await about.click();
    await dialog.waitFor();
    await dismiss(about);
    await about.click();
    assert.equal(await dialog.locator('[data-action="close"]').count(), 2);
    await dialog.locator('[data-action="close"]').last().click();
    await dialog.waitFor({state:'hidden'});

    start('guided and typed questions');
    await open('ask');
    const choices = scope('[data-ask]');
    const expected = Object.keys(questions).sort();
    assert.deepEqual((await ids(choices,'ask')).sort(), [...expected,...expected].sort());
    for (let i=0; i<expected.length*2; i++) {
      if (i) { await page.reload(); await check('ask'); }
      const choice = choices.nth(i);
      const key = await choice.getAttribute('data-ask');
      const [next,refs] = questions[key];
      await answer(choice);
      const refIds = refs.split(' ');
      assert.deepEqual((await ids(scope('[data-evidence]'),'evidence')).sort(), [...refIds,...refIds].sort());
      await citations();
      await scope('button[data-view="' + next + '"]').click();
      await check(next);
      await open('ask');
    }
    const input = scope('input[name="question"]');
    await input.fill('   ');
    await input.press('Enter');
    assert.equal(await choices.count(), 0);
    await input.fill('unmatched <b>question</b>');
    await scope('button[type="submit"]').click();
    assert.deepEqual((await ids(choices,'ask')).sort(), expected);
    await workspace.getByText('unmatched <b>question</b>', {exact:true}).waitFor();
    for (const [key,q] of Object.entries({hold:'pilot', approval:'renewal', measurement:'211 ms', ai:'research', owners:'Who owns this?'})) {
      await input.fill(q);
      await input.press('Enter');
      await verifyAnswer(key);
    }
    assert.equal(await scope('button[data-view]').count(), 4, 'Question history should retain four answers');
    assert.equal(await workspace.getByText('pilot', {exact:true}).count(), 0);

    start('home, project chronology and radar');
    await open('home');
    await citations();
    await actions('home');
    for (const [key,expectedRows] of Object.entries(sources)) {
      await scope('[data-source="' + key + '"]').click();
      await check('data');
      assert.equal(await source.inputValue(), key);
      assert.deepEqual(await ids(rows,'evidence'), expectedRows);
      await open('home');
    }
    await open('project');
    await citations();
    await actions('project');
    await open('radar');
    for (const [key,expectedAsks] of Object.entries({Release:['hold'], Authority:['approval'], 'AI readiness':['ai'], all:['hold','approval','ai']})) {
      const filter = scope('[data-radar-filter="' + key + '"]');
      await filter.click();
      await scope('[data-radar-filter="' + key + '"][aria-pressed="true"]').waitFor();
      assert.deepEqual(await ids(scope('[data-ask]'),'ask'), expectedAsks);
      await fit();
    }
    await page.goBack();
    await scope('[data-radar-filter="AI readiness"][aria-pressed="true"]').waitFor();
    await page.goForward();
    await scope('[data-radar-filter="all"][aria-pressed="true"]').waitFor();
    await citations();
    await actions('radar');

    start('Atlas nodes, bidirectional relationships and history');
    await open('atlas');
    const nodes = scope('[data-node][aria-pressed]');
    const links = scope('[data-node]:not([aria-pressed])');
    const node = id => scope('[data-node="' + id + '"][aria-pressed]');
    const selected = id => scope('[data-node="' + id + '"][aria-pressed="true"]').waitFor();
    const graph = {
      project:['req','approval','release'], req:['project','test'], approval:['project','release'],
      test:['req','release','data'], ops:['release'], release:['test','approval','ops','project'], data:['test']
    };
    assert.deepEqual((await ids(nodes,'node')).sort(), Object.keys(graph).sort());
    await page.waitForFunction(() => {
      const canvas = document.querySelector('#sentinelWorkspace canvas');
      if (!canvas || !canvas.width || !canvas.height) return false;
      return canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some(value => value);
    });
    await node('test').click();
    await selected('test');
    await node('req').click();
    await selected('req');
    await page.goBack();
    await selected('test');
    await page.goForward();
    await selected('req');
    for (const [id,adjacent] of Object.entries(graph)) {
      await node(id).click();
      await selected(id);
      await fit();
      await citations();
      assert.deepEqual((await ids(links,'node')).sort(), adjacent.sort(), id);
      for (const other of adjacent) {
        await scope('[data-node="' + other + '"]:not([aria-pressed])').click();
        await selected(other);
        await node(id).click();
        await selected(id);
      }
    }
    await actions('atlas');

    start('source filters, inventory search, evidence, copy and fallback');
    await open('data');
    const search = scope('input[type="search"]');
    await source.selectOption('all');
    assert.deepEqual(await ids(rows,'evidence'), records);
    for (const [key,expectedRows] of Object.entries(sources)) {
      const filter = scope('[data-source-filter="' + key + '"]');
      await filter.click();
      await scope('[data-source-filter="' + key + '"][aria-pressed="true"]').waitFor();
      assert.equal(await source.inputValue(), key);
      assert.deepEqual(await ids(rows,'evidence'), expectedRows);
      await filter.click();
      assert.equal(await source.inputValue(), 'all');
      assert.deepEqual(await ids(rows,'evidence'), records);
    }
    await page.goBack();
    await scope('[data-source-filter="ops"][aria-pressed="true"]').waitFor();
    assert.deepEqual(await ids(rows,'evidence'), sources.ops);
    await page.goForward();
    await rows.first().waitFor();
    assert.deepEqual(await ids(rows,'evidence'), records);
    await search.fill('MAYA PATEL');
    assert.deepEqual(await ids(rows,'evidence'), [...sources.nas,'R08']);
    await source.selectOption('archive');
    assert.deepEqual(await ids(rows,'evidence'), ['R08']);
    await search.fill('no such file');
    assert.equal(await rows.count(), 0);
    await search.fill('');
    await source.selectOption('all');
    for (const id of records) {
      const trigger = scope('tbody [data-evidence="' + id + '"]');
      const ref = await inspect(trigger);
      const copy = dialog.locator('[data-copy]');
      await copy.click();
      await page.waitForFunction(value => window.copiedReference === value, ref);
      if (id === 'R05') {
        assert.equal(ref, 'demo:R05:r02:Row-4,-columns-B–E');
        await page.evaluate(() => { window.denyCopy = true; });
        await copy.click();
        await page.locator('#toast').filter({hasText:ref}).waitFor();
        await page.evaluate(() => { window.denyCopy = false; });
      }
      const key = Object.keys(sources).find(k => sources[k].includes(id));
      await dialog.locator('[data-source="' + key + '"]').click();
      await dialog.waitFor({state:'hidden'});
      await check('data');
      assert.deepEqual(await ids(rows,'evidence'), sources[key]);
      await source.selectOption('all');
    }

    start('AI cohort, exclusions and downloaded JSON');
    await open('ai');
    await citations();
    const ai = id => scope('[data-ai="' + id + '"]');
    const download = scope('[data-action="download"]');
    for (const id of ['R08','R12']) {
      assert.equal(await ai(id).isDisabled(), true);
      assert.equal(await ai(id).isChecked(), false);
    }
    async function verifyDownload(expectedIds) {
      const [file] = await Promise.all([page.waitForEvent('download'), download.click()]);
      assert.equal(file.suggestedFilename(), 'GENOME_Sentinel_Demo_Research_Package.json');
      const data = JSON.parse(await readFile(await file.path(),'utf8'));
      assert.equal(data.schema, 'genome.synthetic-demo-research-package/v1');
      assert.equal(data.raw_content_included, false);
      assert.equal(data.source_review.record_id, 'R09');
      assert.deepEqual(data.records.map(r => r.record_id).sort(), expectedIds);
      for (const r of data.records) {
        assert.equal(r.source, 'Engineering vault');
        assert.ok(r.path.startsWith('/engineering/sentinel/') && r.revision && r.location);
        assert.ok(!('text' in r || 'rows' in r || 'owner' in r));
      }
      await file.delete();
    }
    await verifyDownload(['R04','R05']);
    await ai('R04').click();
    assert.equal(await ai('R04').isChecked(), false);
    await verifyDownload(['R05']);
    await ai('R05').click();
    assert.equal(await ai('R05').isChecked(), false);
    assert.equal(await download.isDisabled(), true);
    await ai('R04').click();
    assert.equal(await ai('R04').isChecked(), true);
    await verifyDownload(['R04']);
    await ai('R05').click();
    assert.equal(await ai('R05').isChecked(), true);
    await actions('ai');

    start('return links, global search and main navigation');
    await page.locator('#spaceAsk').click();
    await check('ask');
    await page.locator('#spaceFind').click();
    await page.locator('#spaceTerm').fill('Sentinel');
    await page.locator('#spaceMatches [data-place] strong').getByText('Sentinel',{exact:true}).click();
    await check('home');
    for (const id of records) {
      await page.locator('#spaceFind').click();
      await page.locator('#spaceTerm').fill(id);
      await page.locator('#spaceMatches [data-place]').filter({hasText:id + ' ·'}).click();
      await dialog.waitFor();
      assert.ok((await dialog.locator('code').innerText()).startsWith('demo:' + id + ':'));
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
      await check('home');
    }
    for (const destination of ['#case-3','#cases']) {
      await workspace.locator('a[href="' + destination + '"]').click();
      await page.waitForURL(base + destination);
      await workspace.waitFor({state:'detached'});
      await page.locator('#gnav [data-nav="cases"][aria-current="page"]').waitFor({state:'attached'});
      if (destination === '#cases') await page.locator('main [data-to="case-3"]').click();
      await entry.click();
      await check('home');
    }
    const menu = page.locator('#gnavToggle');
    for (const key of ['home','sources','atlas','cases','ask','radar','ai','history-2','how','download']) {
      if (await menu.isVisible() && await menu.getAttribute('aria-expanded') !== 'true') await menu.click();
      await page.locator('#gnav [data-nav="' + key + '"]').click();
      await page.waitForURL(base + '#' + key);
      if (offline) await offlineLoad('#' + key);
      await page.locator('#gnav [data-nav="' + key + '"][aria-current="page"]').waitFor({state:'attached'});
      await workspace.waitFor({state:'detached'});
      if (key === 'download') await page.locator('#cxPage [data-os="mac"]').waitFor();
      else await page.locator('main h1:visible').first().waitFor();
      if (await menu.isVisible()) assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    }
    await page.goBack();
    await page.waitForURL(base + '#how');
    assert.deepEqual([...covered].sort(), records);
    assert.deepEqual(errors, []);
    console.log('Sentinel', width, 'verified', opened, 'evidence opens,', covered.size, 'records and 3 exports');
  } catch (error) {
    console.error('Sentinel', width, phase, page.url(), errors);
    throw error;
  } finally {
    await context.close();
  }
}

async function run() {
  assert(preview && preview.endsWith('/'), 'Supply the Pages URL ending with /');
  const browser = await chromium.launch({executablePath:process.env.CHROME});
  try {
    const test = offline ? disconnectedAudit : audit;
    await test(browser, 1360, 768);
    await test(browser, 390, 844);
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
