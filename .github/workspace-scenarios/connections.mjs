import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base = 'http://127.0.0.1:8333/';
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
  const page = await browser.newPage({viewport:{width:1380,height:1020}, serviceWorkers:'block'});
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const capture = async name => {
    if (process.env.GITHUB_EVENT_NAME !== 'push') return;
    await page.evaluate(()=>document.fonts.ready);
    const bytes=await page.screenshot({type:'jpeg',quality:90,animations:'disabled'});
    console.log('::group::Public demo screenshot '+name);
    for (const chunk of bytes.toString('base64').match(/.{1,6000}/g))
      console.log('GENOME-'+name+' '+chunk);
    console.log('::endgroup::');
  };
  await page.goto(base+'#mine');
  await page.locator('#gnav [data-nav="connect"]').click();
  await page.locator('#cxFind').waitFor();
  const gallery=page.locator('#cxPage');
  const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.equal(await page.locator('#drop').isVisible(),false);
  assert.equal(await gallery.locator('.cx-card').count(),20);
  await fit();
  await capture('empty');
  for(const [term,id] of Object.entries({AWS:'s3',ObjectScale:'objectscale',ECS:'ecs',MinIO:'minio',NAS:'nas',CIFS:'smb',Isilon:'powerscale'})){
    await page.fill('#cxFind',term);
    assert.ok(await gallery.locator('.cx-card[data-own="cxPick:'+id+'"]').isVisible(),term);
  }
  await gallery.locator('[data-own="cxPick:powerscale"]').click();
  await gallery.getByText('Advanced configuration',{exact:true}).click();
  assert.match(await gallery.innerText(),/MetadataIQ/);
  assert.equal(await gallery.locator('code.cx-route').textContent(),'/genome/connections?create=powerscale');
  await fit();
  await capture('power');
  const selection=page.waitForEvent('filechooser');
  await gallery.getByRole('button',{name:'Choose files',exact:true}).click();
  await (await selection).setFiles(['Design.txt','Notes.txt'].map(name=>({name,mimeType:'text/plain',buffer:Buffer.from('Project Maple. '+name)})));
  await page.locator('#myHeading:visible').waitFor();
  await page.locator('#spaceConnect').click();
  await page.locator('#cxLocal [data-own^="cxAsk:"]').first().waitFor();
  assert.match(await page.locator('#cxLocal').innerText(),/2 loaded/);
  await fit();
  await capture('loaded');
  await page.setViewportSize({width:390,height:844});
  await fit();
  await capture('mobile');
  await page.locator('#cxLocal [data-own^="cxAsk:"]').first().click();
  await page.locator('#localAnswer:visible').waitFor();
  assert.match(await page.locator('#localAnswer').innerText(),/bytes|size|\bB\b/i);
  assert.deepEqual(errors,[]);
  console.log('Verified gallery, vendor search, PowerScale options, file chooser, coverage and scoped investigation.');
} finally { await browser.close(); }
