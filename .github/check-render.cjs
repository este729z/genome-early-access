'use strict';

// Run against the candidate Pages directory or the deployed app.
// CHROME=/path/to/chrome node check-workspace.cjs http://localhost:8080/
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = process.argv[2];
const pages = {
  home: 'totals',
  explore: 'browse',
  atlas: 'browse',
  analytics: 'fileAnalytics',
  ask: 'localAsk',
  insights: 'findings',
  pilot:'browse', reports:'cxPage', investigations:'cxPage',
  saved: 'cxPage',
  history: 'cxPage',
  assessments: 'cxPage',
  connect: 'cxPage',
  download: 'cxPage',
};
const panels = [...new Set(Object.values(pages))];
const route = key => ({home: '#mine', connect: '#connections', download: '#download'})[key] || '#mine-' + key;

async function run() {
  assert(base && base.endsWith('/'), 'Provide the base URL ending in /');
  const browser = await chromium.launch({executablePath: process.env.CHROME});
  const page = await browser.newPage({viewport: {width: 1360, height: 768}, serviceWorkers: 'block'});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(12000);
  const $ = q => page.locator(q);
  const fit = async label => {
    const sizes = await page.evaluate(() => {
      const main = document.querySelector('main');
      return {document: document.documentElement.scrollWidth - innerWidth, main: main.scrollWidth - main.clientWidth};
    });
    assert(sizes.document <= 2 && sizes.main <= 2, label + ' horizontal overflow ' + JSON.stringify(sizes));
  };
  const seen = new Set();
  async function check(key) {
    await page.waitForURL(base + route(key));
    await $('#gnav [aria-current="page"][data-nav="' + key + '"]').waitFor({state: 'attached'});
    await $('#' + pages[key]).waitFor();
    const visible = await page.evaluate(ids => ids.filter(id => {
      const el = document.getElementById(id);
      return el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
    }), panels);
    assert.deepEqual(visible, [pages[key]], key + ' must not stack other workspaces');
    if (key === 'atlas') await $('#browse [data-own="dxMode:links"][aria-pressed="true"]').waitFor();
    if (key === 'download') {
      const mac = $('#cxPage [data-os="mac"]');
      const releases = [
        ['early-access-macos-arm64-2', 'GENOME-macOS-AppleSilicon.dmg', '17.46'],
        ['early-access-windows-x64-2', 'GENOME-Windows-x64.exe', '12.89'],
        ['early-access-windows-arm64-2', 'GENOME-Windows-ARM64.exe', '12.97']
      ];
      for (const [tag, file, space] of releases) {
        const url = 'https://github.com/este729z/genome-early-access/releases/download/' + tag + '/';
        const card = $('#cxPage .dlBuild').filter({has: page.locator('a.dlGet[href="' + url + file + '"]')});
        assert.equal(await card.count(), 1, file);
        assert.ok((await card.textContent()).includes(space + ' GiB free'), file + ' preparation space');
        assert.equal(await card.locator('a[href="' + url + 'SHA256SUMS.txt"]').count(), 1);
        assert.match(await card.locator('code').textContent(), /^[a-f0-9]{64}$/);
      }
      assert.match(await mac.textContent(), /22\.86 GiB/);
      assert.equal(await mac.locator('a[href="#mine"]').filter({hasText:'open the browser workspace'}).count(),1);
    }
    await fit(key);
    const name=key+page.viewportSize().width;
    if(process.env.PREVIEW_SHOTS && ['home1280','explore1280','pilot1280','ask1280','home390','explore390'].includes(name)&&!seen.has(name)){
      seen.add(name);
      const jpeg = await page.screenshot({type:'jpeg',quality:63,animations:'disabled'});
      for(const part of jpeg.toString('base64').match(/.{1,5200}/g)) console.log('WS_SHOT_'+name+' '+part);
    }
    console.log('Verified', key, 'at', page.viewportSize().width);
  }
  async function open(key) {
    const menu = $('#gnavToggle');
    if (await menu.isVisible() && await menu.getAttribute('aria-expanded') !== 'true') await menu.click();
    await $('#gnav [data-nav="' + key + '"]').click();
    await check(key);
  }
  try {
    await page.goto(base + '#mine');
    await $('#drop .gn-welcome').waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[1360, 768], [1280, 720], [390, 844]]) {
      await page.setViewportSize({width, height});
      const welcome = await $('#drop .gn-welcome').boundingBox();
      const help = await $('#cxHome details').filter({hasText:'How are files handled?'}).boundingBox();
      assert(welcome && help && Math.abs(welcome.x - help.x) <= 2 && Math.abs(welcome.width - help.width) <= 2,
        'Picker and help widths at ' + width + ' ' + JSON.stringify({welcome, help}));
      if (width > 860) {
        const [height, total] = await $('.app > aside').evaluate(e => [e.clientHeight, e.scrollHeight]);
        assert(total <= height + 2, 'Sidebar needs ' + total + 'px in ' + height + 'px at ' + width);
      }
      await fit('Empty workspace ' + width);
    }
    await page.setViewportSize({width: 1280, height: 720});
    await page.setInputFiles('#choose', [
      ['Budget.txt', 'See Contract.txt for the settlement terms.'],
      ['Contract.txt', 'Settlement is due on 2027-06-30.'],
      ['Minutes.txt', 'Use Budget.txt for the proposed cost.'],
      ['Forecast.txt', 'Review Minutes.txt before approval.'],
    ].map(([name, text]) => ({name, mimeType:'text/plain', buffer:Buffer.from(text)})));
    await check('explore');
    await $('#browse .dx-map-toggle svg').waitFor();
    await $('#browse .dx-list').waitFor();
    await $('#browse [data-own^="dxPick:"]').nth(3).waitFor();
    const icon = await $('#browse .dx-map-toggle svg').evaluate(el=>{const {width,height}=el.getBoundingClientRect();return {width,height,visible:!!el.getClientRects().length}});
    console.log('Measured size map icon after the four file rows rendered',icon);
    assert.ok(icon.visible && icon.height>0);
    assert(icon && icon.height<=24,'Size map icon must not inherit the file grid minimum height');
    const list=await $('#browse .dx-list').boundingBox();
    assert(list.y<page.viewportSize().height-42,'First file should be visible on a laptop');
    console.log('Size map icon',icon.height,'px, list starts at',list.y,'px');
    const picks = $('#browse [data-own^="dxPick:"]');
    await picks.first().waitFor();
    assert.equal(await picks.count(), 4);
    const pickId = await picks.first().getAttribute('data-own');
    await picks.first().click();
    const selected = () => $('#browse [data-own="' + pickId + '"][aria-pressed="true"]').waitFor();
    await selected();
    await $('#dxFocus').click();
    await $('#browse[data-focus]').waitFor();
    const main = await $('main').boundingBox();
    const explorer = await $('#browse').boundingBox();
    assert(explorer.x >= main.x - 2 && explorer.x + explorer.width <= main.x + main.width + 2,
      'Explorer Focus extends behind navigation ' + JSON.stringify({main, explorer}));
    await fit('Focus');
    await $('#dxFocus').click();
    await open('home');
    const compact = await $('main').evaluate(el=>[el.clientHeight,el.scrollHeight]);
    console.log('Home height vs contents',compact);
    assert(compact[1] <= compact[0]+8,'Sample Home must fit on the laptop');
    await open('analytics');
    await open('ask');
    await page.goBack();
    await check('analytics');
    await page.goForward();
    await check('ask');
    for (const key of ['insights', 'saved', 'history', 'assessments', 'atlas', 'explore']) await open(key);
    await selected();
    await open('reports');
    await open('investigations');
    await open('pilot');
    await $('#dxAiStudio, #dxAiPending').first().waitFor();
    assert.equal(await $('.dx-grid').first().isVisible(),false,'AI Studio should be its own view');
    await open('explore');
    const tray=$('#dxSelection');
    assert(!await tray.locator('.dx-study').isVisible(),'Visiting Studio should not expand Explorer');
    await tray.getByRole('button',{name:'Resume investigation'}).click();
    await tray.locator('.dx-study').waitFor();
    await tray.getByRole('button',{name:'Hide investigation'}).click();
    await $('#find').fill('Contract');
    await $('#find').press('Enter');
    await open('home');
    await open('explore');
    assert.equal(await $('#find').inputValue(),'Contract');
    await $('#find').fill('');
    await selected();
    await page.setViewportSize({width:390, height:844});
    for (const key of ['home', 'ask', 'connect', 'download', 'explore']) await open(key);
    await selected();
    assert.equal(await picks.count(), 4);
    await open('atlas');
    await open('analytics');
    await open('insights');
    await open('explore');
    assert.deepEqual(errors, []);
    console.log('Verified navigation, app sizing, history and retained file selection.');
  } catch (error) {
    console.error('Current URL and page errors', page.url(), errors);
    throw error;
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
