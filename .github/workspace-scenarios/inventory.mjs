import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base = 'http://127.0.0.1:8333/';
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
  const page = await browser.newPage({viewport:{width:1366,height:768}, serviceWorkers:'block'});
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base+'#mine');
  const csv = [80,90,110].map((size,i)=>({
    name:'snapshot-'+(i+1)+'.csv', mimeType:'text/csv',
    buffer:Buffer.from('path,bytes\n/Operations/Field notes.pdf,'+size+'000000000\n')
  }));
  await page.setInputFiles('#choose',csv);
  await page.locator('#nextAction [data-own="dxInventoryStart"]').click();
  const panel = page.locator('#listedResult');
  await panel.locator('.ls-plan > summary').click();
  const date = days => new Date(Date.now()+days*86400000).toISOString().slice(0,10);
  for(let i=0;i<3;i++) await panel.locator('[data-ls-date]').nth(i).fill(date(i-3));
  await panel.locator('[data-ls-limit]').fill('120');
  await panel.locator('[data-ls-through]').fill(date(0));
  await panel.locator('[data-ls-costs] > summary').click();
  await panel.locator('[data-ls-price]').fill('0.25');
  await panel.locator('[data-ls-budget]').fill('10');
  await panel.locator('[data-ls-lead]').fill('2');
  await panel.locator('[data-ls-scope]').check();
  await panel.locator('[data-own="listedSeriesRunway:0"]').click();
  const recent = panel.locator('.ls-order tbody tr').filter({hasText:'Recent interval'});
  const cells=recent.locator('td');
  assert.ok((await cells.nth(0).innerText()).includes(date(-2)));
  assert.ok((await cells.nth(1).innerText()).includes(date(0)));
  assert.ok((await cells.nth(2).innerText()).includes(date(2)));
  assert.match(await cells.nth(2).innerText(),/2 days longer/);
  await panel.locator('[data-ls-lead]').fill('4');
  assert.equal(await recent.count(),0);
  await panel.locator('[data-own="listedSeriesRunway:0"]').click();
  assert.ok((await cells.nth(0).innerText()).includes(date(-4)));
  await recent.locator('button').click();
  await panel.locator('[data-own="listedRow:b:1"]').click();
  const source = page.locator('dialog[open] #listingSource');
  assert.match(await source.innerText(),/snapshot-3\.csv/);
  assert.deepEqual(await source.locator('code').allTextContents(),['/Operations/Field notes.pdf','110000000000']);
  await page.setViewportSize({width:390,height:844});
  assert.equal(await source.isVisible(),true);
  await page.setViewportSize({width:1380,height:1020});
  await page.reload();
  await page.setInputFiles('#choose',['A','B','C'].map(name=>({
    name:name+'.txt',mimeType:'text/plain',buffer:Buffer.from(name.repeat(40))
  })));
  await page.waitForFunction(()=>document.body.textContent.includes('Discovery used 3 files'));
  const pick=page.locator('[data-own^="dxPick:"]');
  assert.equal(await pick.count(),3);
  for(let i=0;i<3;i++)await pick.nth(i).click();
  await page.locator('[data-own="dxStudy"]').click();
  await page.locator('#preflight > summary').click();
  await page.locator('[data-own="destTarget:linux"]').click();
  await page.fill('#waveForm [name=capacity]','0.00000005');
  await page.click('#waveForm button[type=submit]');
  const form=page.locator('#forecastForm');
  await form.locator('[name=rate]').fill('10');
  await form.locator('[name=minutes]').fill('5');
  await form.locator('.wt-calendar summary').click();
  await form.locator('[name=firstDay]').fill('2028-02-25');
  await form.locator('[name=finishDay]').fill('2028-02-29');
  await form.locator('[name=pattern]').selectOption('weekday');
  await form.locator('[name=blockedDates]').fill('2028-02-28');
  await form.locator('button[type=submit]').click();
  const cal=page.locator('#forecastResult .wt-dates');
  assert.match(await cal.innerText(),/1 window finishes after 2028-02-29/);
  await cal.locator('[data-own="forecastWindow:3"]').first().click();
  assert.match(await page.locator('#forecastFiles').innerText(),/2028-03-01/);
  await page.locator('#forecastFiles [data-own^="waveFile:"]').click();
  assert.match(await page.locator('#detail[open] #proof-title').innerText(),/^[ABC]\.txt/);
  console.log('Verified schedule, unavailable date and late source inspection.');
  assert.deepEqual(errors,[]);
  console.log('Verified lead-time edits, funded extension, source interval and exact supporting inventory row.');
} finally { await browser.close(); }
