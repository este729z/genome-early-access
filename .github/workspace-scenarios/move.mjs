import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const base = 'https://este729z.github.io/genome-early-access/';
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
  const page = await browser.newPage({viewport:{width:1380,height:1020}, serviceWorkers:'block'});
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  {
  await page.goto(base+'#mine');
  const file=(name,text)=>({name,mimeType:'text/plain',buffer:Buffer.from(text)});
  await page.setInputFiles('#choose',[file('Schedule.txt','MoveScope. See Plan.txt.'),file('Plan.txt','Read Budget.txt and Terms.txt.'),file('Budget.txt','Price.'),file('Terms.txt','Payment terms.')]);
  await page.locator('#gnav [data-nav="atlas"]').click();
  await page.locator('#find').fill('MoveScope');
  await page.locator('[data-own="dxOutside"]').click();
  const panel=page.locator('#dxOutsideResults [data-move-preview]');
  const add=panel.locator('[data-own^="dxOutsideTry:"]');
  await add.first().waitFor();
  assert.equal(await add.count(),1);
  await add.first().click();
  assert.equal(await add.count(),2);
  const proof=panel.locator('.mvb-proof').filter({hasText:'New links to check'});
  await proof.locator('summary').click();
  assert.equal(await proof.locator('li').count(),2);
  await proof.locator('li').filter({hasText:'Budget.txt'}).locator('button').click();
  const source=page.locator('#detail[open]');
  await source.waitFor();
  assert.match(await source.locator('#proof-title').innerText(),/Plan\.txt/);
  assert.match((await source.locator('mark').allTextContents()).join(''),/Budget\.txt/);
  await page.keyboard.press('Escape');
  await page.setViewportSize({width:390,height:844});
  assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await add.first().click();
  await add.first().click();
  assert.equal(await add.count(),0);
  assert.equal(await panel.locator('.mvb-proof li').count(),3);
  await panel.locator('[data-own="dxOutsideUndo:0"]').click();
  assert.equal(await add.count(),1);
  await panel.locator('[data-own="dxOutsideReset:0"]').click();
  assert.equal(await panel.locator('.mvb-proof').count(),0);
  assert.equal(await page.locator('#find').inputValue(),'MoveScope');
  assert.deepEqual(errors,[]);
  console.log('Move preview exposed two new links, reopened the exact mention, and preserved filters through undo/reset.');
  }
} finally { await browser.close(); }
