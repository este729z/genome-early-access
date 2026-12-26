import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base = 'http://127.0.0.1:8333/';
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
  const page = await browser.newPage({viewport:{width:1380,height:1020}, serviceWorkers:'block'});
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
  const result=page.locator('#waveCheckResults');
  const listing=['Share,File path,Logical bytes,Kind,Comment','Ops,old,500,dir,irrelevant','Team,Ledger.txt,1,file,other',...files.map(([path,text])=>'Ops,'+path+','+Buffer.byteLength(text)+',file,unused')].join('\n');
  const upload=async data=>{
    await page.setInputFiles('#waveListing',{name:'target.csv',mimeType:'text/csv',buffer:Buffer.from(data)});
    await page.check('#destMapConfirm');
    await result.locator('[data-destination-apply]').click();
  };
  await upload(listing);
  await page.selectOption('#waveBucketSelect','1');
  await result.locator('.wc-sum').waitFor();
  assert.match(await result.innerText(),/4 of 4 scheduled files matched/);
  assert.match(await result.innerText(),/1 folder total/);
  const proof=result.locator('tr').filter({hasText:'Ledger.txt'}).locator('.wc-evidence');
  await proof.locator('summary').click();
  const text=await proof.innerText();
  assert.ok(text.includes('row 3')&&text.includes('record 4')&&text.includes('Ops')&&text.includes('Logical bytes'),text);
  assert.doesNotMatch(text,/Team|Comment|unused/);
  await page.selectOption('#waveBucketSelect','0');
  await result.locator('[data-own="waveCheckFilter:different"]').click();
  assert.doesNotMatch(await result.innerText(),/Ops/);
  await result.locator('.wc-evidence summary').click();
  assert.match(await result.locator('.wc-evidence').innerText(),/Team/);
  await upload(listing+'\nTeam,Ledger.txt,10,file,repeated');
  assert.equal(await page.locator('#waveBucketSelect').count(),0);
  assert.match(await result.innerText(),/No comparison was made/);
  assert.deepEqual(errors,[]);
  console.log('Verified original row and field identity, folder exclusions, location switching and duplicate refusal.');
} finally { await browser.close(); }
