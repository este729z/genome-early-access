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
  const files=[
    ['Ledger.txt','Settlement reference data.'],
    ['Monthly.txt','See "Ledger.txt" for settlement details.'],
    ['Annual.txt','Read "Monthly.txt" for each closing period.'],
    ['Unrelated.txt','A separate set of records.']
  ];
  await page.setInputFiles('#choose',files.map(([name,text])=>({name,mimeType:'text/plain',buffer:Buffer.from(text)})));
  await page.waitForFunction(()=>document.body.textContent.includes('Discovery used 4 files'));
  const pick=page.locator('[data-own^="dxPick:"]');
  assert.equal(await pick.count(),4);
  for(let i=0;i<4;i++)await pick.nth(i).click();
  await page.locator('[data-own="dxStudy"]').click();
  await page.locator('#preflight > summary').click();
  await page.locator('[data-own="destTarget:linux"]').click();
  await page.fill('#waveForm [name=capacity]','1');
  await page.click('#waveForm button[type=submit]');
  await page.getByText('Check this plan against a destination listing',{exact:true}).click();
  const listing=['path,bytes',...files.slice(1).map(([path,text])=>path+','+Buffer.byteLength(text))].join('\n');
  await page.setInputFiles('#waveListing',{name:'destination.csv',mimeType:'text/csv',buffer:Buffer.from(listing)});
  const result=page.locator('#waveCheckResults');
  await result.locator('.wc-sum').waitFor();
  assert.match(await result.innerText(),/3 of 4 scheduled files matched by path and size/);
  await result.getByText('Review linked matches',{exact:true}).click();
  assert.equal(await result.locator('tbody tr').count(),2);
  assert.doesNotMatch(await result.locator('tbody').innerText(),/Unrelated/);
  await result.locator('tr').filter({hasText:'Annual.txt'}).getByText(/Trace 2 steps/).click();
  assert.equal(await result.locator('blockquote').count(),2);
  await result.getByRole('button',{name:'Open mention in Monthly.txt'}).click();
  const dialog=page.locator('#detail[open]');
  assert.equal(await dialog.locator('#proof-title').innerText(),'Monthly.txt');
  assert.match(await dialog.locator('mark').first().innerText(),/Ledger\.txt/);
  await page.keyboard.press('Escape');
  await result.locator('[data-own^="waveImpactPage:"]').click();
  await result.locator('[data-own="waveImpactClose:0"]').click();
  assert.equal(await result.locator('tbody tr').count(),2);
  await result.locator('[data-own="waveCheckAsk:linked"]').click();
  assert.match(await page.locator('#dxAskLabel').innerText(),/2 chosen files/);
  assert.deepEqual(errors,[]);
  console.log('Verified matching copy review, scoped Ask, original citation, direct and indirect mentions.');
} finally { await browser.close(); }
