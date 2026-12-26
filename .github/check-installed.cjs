'use strict';

// CHROME=/path/to/chrome node .github/check-installed.cjs http://127.0.0.1:8047/
// Run only against a disposable checkout. No real installer, app, or desktop port is opened.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { createHash, X509Certificate } = require('node:crypto');
const { createServer } = require('node:https');
const { writeFileSync } = require('node:fs');
const { once } = require('node:events');
const { setTimeout: pause } = require('node:timers/promises');

const report = {
  surface:'Get desktop and browser app',
  checked:[], intercepted:[], simulated:[],
  untested:['Native browser install prompt and OS installation','Installer contents and signatures',
    'Availability of external URLs and local desktop processes','Real device storage eviction and quotas']
};
function passed(message) {
  console.log('Verified', message);
  report.checked.push(message);
}

// The production UI registers sw.js only on HTTPS. Give the disposable browser a
// loopback-only fixture with its own in-memory certificate. Serve the exact app
// and worker bytes except for the release markers in the old-version scenario.
async function fixture() {
  const source = new URL(process.argv[2]);
  assert(['127.0.0.1','localhost'].includes(source.hostname) && source.protocol === 'http:' &&
    !source.username && !source.password && source.href.endsWith('/'), 'Supply a local HTTP preview ending in /');
  const files = new Map();
  for (const name of ['sw.js','index.html','engineering.html','genome.svg','manifest.webmanifest',
    'icons/genome-192.png','icons/genome-512.png','pdfjs/LICENSE','pdfjs/pdf.min.mjs','pdfjs/pdf.worker.min.mjs']) {
    const response = await fetch(new URL(name,source), {redirect:'error'});
    assert.equal(response.status, 200, name);
    files.set(name, {type:response.headers.get('content-type'), bytes:Buffer.from(await response.arrayBuffer())});
  }
  const release = files.get('sw.js').bytes.toString().match(/const RELEASE = '([^']+)'/)[1];
  assert(files.get('index.html').bytes.includes("const expectedRelease = '" + release + "'"));
  const keypair = execFileSync('openssl', ['req','-x509','-newkey','rsa:2048','-nodes','-days','1',
    '-subj','/CN=127.0.0.1','-addext','subjectAltName=IP:127.0.0.1','-keyout','-','-out','-'],
    {stdio:['ignore','pipe','pipe']});
  const spki = new X509Certificate(keypair).publicKey.export({type:'spki',format:'der'});
  let failed;
  const state = {prior:false, workerRequests:0, release, requests:[],
    rejected:new Promise(resolve => { failed = resolve; }),
    pin:createHash('sha256').update(spki).digest('base64')};
  const server = createServer({cert:keypair,key:keypair}, (req,res) => {
    // Chromium can leave the worker's own network stack online when the tab is offline.
    // Drop the loopback transport as well so a live response cannot mask a cache miss.
    if (state.disconnected) return req.socket.destroy();
    state.requests.push(req.url);
    const name = req.url === '/' ? 'index.html' : req.url.slice(1);
    const file = files.get(name);
    if (!file || req.method !== 'GET') return res.writeHead(404).end();
    if (name === 'sw.js') {
      state.workerRequests++;
      if (state.rejectWorker) return res.writeHead(503).end(failed);
    }
    const changeMarker = state.prior && (name === 'index.html' || name === 'sw.js');
    const body = changeMarker ? file.bytes.toString().replace("'" + release + "'", "'test-prior-release'") : file.bytes;
    res.writeHead(200, {'Content-Type':file.type, 'Cache-Control':'no-cache'});
    res.end(body);
  });
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  return Object.assign(state, {base:'https://127.0.0.1:' + server.address().port + '/', server});
}

async function profile(browser, site, width, test) {
  const context = await browser.newContext({serviceWorkers:'allow', acceptDownloads:false,
    viewport:{width,height:844}, hasTouch:width < 600, reducedMotion:'reduce'});
  context.setDefaultTimeout(15000);
  const errors = [];
  // Leave requests to the worker entirely native. Links are intercepted before navigation.
  context.on('requestfailed', request => console.log('Failed request',request.url(),request.failure()?.errorText));
  context.on('console', msg => {
    if (msg.type() === 'error' || msg.type() === 'warning') console.log('Browser',msg.text().slice(0,300));
  });
  context.on('serviceworker', worker => console.log('Worker',worker.url()));
  await context.addInitScript(() => {
    // Keep the real browser prompt out of headless runs. Exercise its JS contract below.
    window.addEventListener('beforeinstallprompt', event => {
      if (event.isTrusted) { event.preventDefault(); event.stopImmediatePropagation(); }
    }, true);
    window.auditLinks = [];
    document.addEventListener('click', event => {
      const anchor = event.target.closest('a[href]');
      if (!anchor || anchor.origin === location.origin) return;
      event.preventDefault();
      if (event.isTrusted) window.auditLinks.push(anchor.href);
    }, true);
  });
  context.on('page', page => page.on('pageerror', e => errors.push(e.message)));
  const page = await context.newPage();
  try {
    await page.goto(site.base + '#download');
    await page.locator('#installState').waitFor();
    await test(page,context);
    assert.deepEqual(errors, []);
  } catch (error) {
    console.error('Installed app check', width, errors, site.workerRequests,site.requests.slice(-30),
      await page.locator('#installState').textContent({timeout:500}).catch(() => 'No status'));
    if (!page.isClosed()) console.error('Browser state', await page.evaluate(async () => {
      const r = await navigator.serviceWorker.getRegistration();
      return {control:navigator.serviceWorker.controller?.state, active:r?.active?.state, waiting:r?.waiting?.state,
        installing:r?.installing?.state, caches:await caches.keys(), online:navigator.onLine};
    }));
    throw error;
  } finally {
    site.disconnected = false;
    await context.close();
  }
}
async function ready(page) {
  await page.locator('#installState').filter({hasText:'Offline copy checked'}).waitFor({timeout:24000});
  assert.equal(await page.locator('#repairCopy').isVisible(), false);
  assert.equal(await page.evaluate(() => navigator.serviceWorker.controller?.state), 'activated');
}
async function waiting(page, label='Prepare offline access') {
  await page.locator('#repairCopy:enabled').filter({hasText:label}).waitFor({timeout:30000});
}
async function removeIcon(page) {
  await page.evaluate(async () => {
    const name = (await caches.keys()).find(k => k.startsWith('genome-browser-shell:'));
    if (!name || !await (await caches.open(name)).delete('./icons/genome-192.png'))
      throw Error('Expected cached app icon');
    window.dispatchEvent(new Event('online'));
  });
  await waiting(page);
}
async function missingWorkerAndRepair(page,context,site) {
  // First registration received a 503. Recover through the visible control.
  await Promise.race([site.rejected, new Promise((_,reject) => {
    setTimeout(() => reject(Error('Initial worker registration missing')),20000).unref();
  })]);
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then(() => true));
  await waiting(page);
  assert.equal(await page.evaluate(() => !!navigator.serviceWorker.controller), false);
  site.rejectWorker = false;
  const repair = page.locator('#repairCopy');
  await repair.click();
  await ready(page);
  assert.ok(site.workerRequests >= 2);
  passed('First registration failure and explicit retry in a fresh profile');

  await removeIcon(page);
  site.disconnected = true;
  await context.setOffline(true);
  await waiting(page);
  await repair.click();
  await page.locator('#installState').filter({hasText:'Could not verify'}).waitFor({timeout:30000});
  site.disconnected = false;
  await context.setOffline(false);
  await waiting(page);
  await repair.click();
  await ready(page);
  assert.ok(await page.evaluate(async () => !!await caches.match('./icons/genome-192.png')));
  passed('Missing cached icon, failed offline repair, successful repair after reconnect');

  site.disconnected = true;
  await context.setOffline(true);
  const load = await page.reload();
  assert.ok(load?.fromServiceWorker() && load.status() === 200);
  await ready(page);
  const manifest = await page.evaluate(async () => {
    // connect-src is intentionally disabled. Inspect the installed app's own cache.
    const response = await caches.match(document.querySelector('link[rel="manifest"]').href);
    const data = await response.json();
    for (const icon of data.icons) {
      const img = new Image();
      img.src = icon.src;
      await img.decode();
      if (icon.sizes !== img.naturalWidth + 'x' + img.naturalHeight) throw Error(icon.src);
    }
    return data;
  });
  assert.equal(manifest.start_url, './#mine');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  assert.deepEqual(manifest.icons.map(i => i.sizes).sort(), ['192x192','512x512']);
  passed('Repaired worker reload, app manifest and both decoded icon sizes with network disabled');
}

async function update(page,context,site) {
  await ready(page);
  const hasRelease = release => page.evaluate(async value =>
    (await caches.keys()).some(key => key.endsWith(':' + value)), release);
  assert.ok(await hasRelease('test-prior-release'));
  await removeIcon(page);
  site.prior = false;
  const repair = page.locator('#repairCopy');
  await repair.click();
  await waiting(page,'Check for updates');
  assert.ok(!await hasRelease(site.release), 'An old worker must reject a mismatched snapshot');
  const before = site.workerRequests;
  await repair.click();
  // Poll the resolved CacheStorage result, not the pending promise for the keys.
  const limit = Date.now() + 30000;
  while (Date.now() < limit && (site.workerRequests === before || !await hasRelease(site.release))) {
    await pause(100);
  }
  assert.ok(site.workerRequests > before, 'Update must request sw.js');
  assert.ok(await hasRelease(site.release), 'The updated worker must cache the current release');
  await page.locator('#installState').filter({hasNotText:'Preparing offline access'}).waitFor();
  // A waiting worker may activate only after the last tab of the old release closes.
  await page.close();
  const fresh = await context.newPage();
  await fresh.goto(site.base + '#download');
  await ready(fresh);
  const names = await fresh.evaluate(() => caches.keys());
  assert.ok(names.some(k => k.endsWith(':' + site.release)));
  assert.ok(!names.some(k => k.endsWith(':test-prior-release')));
  passed('Old-release repair rejection, Check for updates, new worker activation and stale cache removal');
}

async function downloadControls(page, context, site, width) {
  await ready(page);
  site.disconnected = true;
  await context.setOffline(true);
  const load = await page.reload();
  assert.ok(load?.fromServiceWorker() && load.status() === 200);
  await ready(page);
  const dl = page.locator('#cxPage .dl');
  for (const os of ['linux','win','mac','other']) {
    const button = dl.locator('[data-platform="' + os + '"]');
    await button.click();
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    assert.equal(await dl.locator('[data-platform][aria-pressed="true"]').count(),1);
    assert.equal(await dl.locator('[data-os][data-picked="true"]:focus').getAttribute('data-os'),os);
    assert.match(await dl.locator('#platformHint').innerText(),/selected/);
  }
  const details = dl.locator('details');
  const count = await details.count();
  assert.ok(count >= 9);
  for (let i=0; i<count; i++) {
    const item = details.nth(i);
    if (!await item.evaluate(e => e.open)) await item.locator('summary').click();
    assert.equal(await item.evaluate(e => e.open),true);
  }
  await dl.locator('#installGuide').waitFor();
  assert.ok((await dl.locator('#installGuide').innerText()).length > 15);
  passed(width + 'px offline: four platform selectors, ' + count + ' disclosure panels and install guide');

  const repo = 'https://github.com/este729z/genome-early-access/';
  const expected = [repo + 'blob/main/GUIDE.md', repo + 'blob/main/GENOME-LICENSE.md',
    'http://127.0.0.1:18082/genome/estate', 'http://127.0.0.1:8080/genome/estate'];
  for (const [tag,file] of [
    ['ubuntu-x64-1','GENOME-Ubuntu-x64.deb'], ['ubuntu-arm64-1','GENOME-Ubuntu-ARM64.deb'],
    ['windows-x64-2','GENOME-Windows-x64.exe'], ['windows-arm64-2','GENOME-Windows-ARM64.exe'],
    ['macos-arm64-2','GENOME-macOS-AppleSilicon.dmg']
  ]) {
    const suffix = 'early-access-' + tag;
    const path = repo + 'releases/download/' + suffix + '/';
    const card = dl.locator('.dlBuild').filter({has:page.locator('a.dlGet[href="' + path + file + '"]')});
    assert.match(await card.locator('code').innerText(),/^[a-f0-9]{64}$/);
    const targets = [file,'SHA256SUMS.txt','EVALUATION-LICENSE.md','THIRD-PARTY-NOTICES.md'].map(s => path+s);
    targets.push(repo + 'releases/tag/' + suffix);
    assert.deepEqual(await card.locator('a[href^="https:"]').evaluateAll(links => links.map(a => a.href)),targets);
    expected.push(...targets);
  }
  const external = dl.locator('a[href^="http"]');
  assert.equal(await external.count(),expected.length);
  for (let i=0; i<expected.length; i++) {
    const link = external.nth(i);
    const href = await link.getAttribute('href');
    if (href.startsWith('http:')) {
      assert.equal(await link.getAttribute('target'),'_blank');
      assert.match(await link.getAttribute('rel'),/noopener/);
    }
    await link.click();
    assert.equal(await page.evaluate(() => window.auditLinks.at(-1)),href);
  }
  const clicks = await page.evaluate(() => window.auditLinks);
  assert.deepEqual(clicks.sort(),expected.sort());
  assert.equal(page.url(),site.base + '#download');
  assert.equal(context.pages().length,1);
  report.intercepted.push({width, destinations:clicks});
  passed(width + 'px: ' + clicks.length + ' trusted external clicks with navigation intercepted');

  const internal = dl.locator('a[href="#mine"]');
  const links = await internal.count();
  assert.equal(links,6);
  for (let i=0; i<links; i++) {
    await internal.nth(i).click();
    await page.waitForURL(site.base + '#mine');
    await page.locator('#drop .gn-welcome').waitFor();
    const menu = page.locator('#gnavToggle');
    if (await menu.isVisible() && await menu.getAttribute('aria-expanded') !== 'true') await menu.click();
    await page.locator('#gnav [data-nav="download"]').click();
    await page.waitForURL(site.base + '#download');
    await ready(page);
  }
  passed(width + 'px offline: all six browser workspace links and returns through Get desktop');

  // Exercise both outcomes of the browser-provided install event. Do not call an OS installer.
  for (const result of ['dismissed','error']) {
    await page.evaluate(outcome => {
      const event = new Event('beforeinstallprompt',{cancelable:true});
      window.promptCalls = 0;
      event.prompt = async () => {
        window.promptCalls++;
        if (outcome === 'error') throw Error('No prompt available in test browser');
      };
      event.userChoice = Promise.resolve({outcome});
      if (window.dispatchEvent(event)) throw Error('Install event was not captured');
    },result);
    const button = dl.locator('#installBrowser');
    await button.click();
    await button.waitFor({state:'hidden'});
    assert.equal(await page.evaluate(() => window.promptCalls),1);
    await dl.locator('#installHelp').waitFor();
    if (result === 'error') await dl.locator('#installHelp[open] #installGuide').waitFor();
  }
  await page.evaluate(() => window.dispatchEvent(new Event('appinstalled')));
  await dl.locator('#installState').filter({hasText:'Opened as an app'}).waitFor();
  assert.equal(await dl.locator('#installHelp').isVisible(),false);
  assert.equal(await dl.locator('#installBrowser').isVisible(),false);
  report.simulated.push({width,events:['beforeinstallprompt dismissed','beforeinstallprompt rejected','appinstalled']});
  console.log('Verified UI event simulation only:', width, 'dismissal, failure fallback and standalone state');
}

async function run() {
  const site = await fixture();
  let browser;
  try {
    browser = await chromium.launch({executablePath:process.env.CHROME,
      args:['--ignore-certificate-errors-spki-list=' + site.pin]});
    site.rejectWorker = true;
    await profile(browser,site,1360,(p,c) => missingWorkerAndRepair(p,c,site));
    site.prior = true;
    await profile(browser,site,1360,(p,c) => update(p,c,site));
    for (const width of [1360,390]) {
      await profile(browser,site,width,(p,c) => downloadControls(p,c,site,width));
    }
  } finally {
    await browser?.close();
    site.server.close();
    site.server.closeAllConnections();
  }
}
run().catch(error => {
  report.failure = error.message;
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  if (process.env.AUDIT_OUT) writeFileSync(process.env.AUDIT_OUT,JSON.stringify(report,null,2));
});
