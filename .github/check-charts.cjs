'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.argv[2], results=[], errors=[];
const save=()=>fs.writeFileSync(process.env.AUDIT_OUT,JSON.stringify({summary:{verified:results.length,errors:errors.length},results,errors}));
async function run(browser,width){
 const ctx=await browser.newContext({viewport:{width,height:860},reducedMotion:'reduce',serviceWorkers:'block'});
 const page=await ctx.newPage();const el=q=>page.locator(q);
 page.setDefaultTimeout(7500);page.on('pageerror',e=>errors.push(e.message));
 const pass=(route,target,detail)=>results.push({width,route,target,detail});
 const waitFor=(hash)=>page.waitForURL(base+hash);
 const returning=async(hash,route,source)=>{
   await waitFor(hash);
   await el('main h1').filter({hasText:source}).first().waitFor();
   await page.goBack();await waitFor(route);await el('[data-ga-scope]>.ga-head').waitFor()
 };
 try{
  await page.goto(base+'#home');await el('[data-ga-scope]>.ga-head').waitFor();
  const rail=el('#railSize');
  if(await rail.isVisible()){
    for(const value of ['false','true']){
      await rail.click();assert.equal(await rail.getAttribute('aria-expanded'),value);pass('#home','Sidebar',value);
    }
  }
  const skip=el('button.skip');await skip.focus();await page.keyboard.press('Enter');
  assert(await el('main:focus').count());pass('#home','Skip navigation','Main is focused');
  await el('#spaceFind').click();await el('#spaceDismiss').click();await el('#spacePalette').waitFor({state:'hidden'});
  await page.keyboard.press('/');await el('#spaceTerm').fill('Sentinel');
  await el('#spaceMatches button').filter({hasText:'Controller release'}).first().click();
  await waitFor('#sentinel');await el('#sentinelNav').waitFor();pass('#home','Search for Sentinel','Project overview');
  await el('.workspace > footer a[href="#sentinel"]').click();await el('#sentinelNav').waitFor();pass('#sentinel','Footer project','Project overview');
  await el('#spaceAsk').click();await waitFor('#sentinel-ask');await el('#ask-input:focus').waitFor();pass('#sentinel','Project question','Question field');
  await el('#spaceConnect').click();await waitFor('#connections');await el('#cxPage').waitFor();pass('#sentinel','Connections','#connections');
  await el('.switcher [href="#demo"]').click();await waitFor('#demo');await el('[data-ga-scope]>.ga-head').waitFor();
  await el('#spaceAsk').click();await waitFor('#ask');pass('#demo','Header Ask GENOME','#ask');
  await el('.switcher [href="#mine"]').click();await waitFor('#mine');pass('#ask','My workspace','#mine');
  for(const route of ['#home','#demo']){
   await page.goto(base+route);await el('[data-ga-scope]>.ga-head').waitFor();
   const selectDept=async i=>{await el('.ga-head [data-ga-dept="'+i+'"]').click();await el('[data-ga-scope="'+i+'"]').waitFor()};
   const widget=w=>el('[data-widget="demo-'+w+'"]');
   const choose=async(w,v)=>{
    await widget(w).locator('[data-chart="'+v+'"]').click();
    assert.equal(await widget(w).locator('[data-plot="'+v+'"]').getAttribute('hidden'),null);
   };
   for(const dep of [0,1,2,3,4]){
    await selectDept(dep);
    for(const [view,v] of [['trend','area'],['mix','bars'],['mix','tiles']]){
     await choose(view,v);
     const btns=widget(view).locator(v==='tiles'?'.ga-tiles button':'.ga-bars button');
     const n=await btns.count();assert(n);
     for(let i=0;i<n;i++){
       const item=btns.nth(i),name=(await item.locator('span').first().textContent()).trim();
       const dest=await widget(view).locator('.ga-bars button').nth(i).getAttribute('data-to');
       await item.click();await returning('#'+dest,route,name);
       pass(route,view+' '+v+' · '+name,'#'+dest);
       await el('[data-ga-scope="'+dep+'"]').waitFor();
     }
    }
    await choose('trend','matrix');
    const cells=widget('trend').locator('button[data-snapshot]');
    const count=await cells.count();
    for(let k=0;k<count;k++){
     const item=cells.nth(k),name=(await item.getAttribute('aria-label')).split(' · ')[0];
     await item.click();
     const tray=widget('trend').locator('.ga-snapshot');
     assert((await tray.innerText()).includes(name),name);
     const src=tray.locator('button[data-to^="source-"]'),dest=await src.getAttribute('data-to');
     await src.click();await returning('#'+dest,route,name);pass(route,'Heatmap '+name+' '+k,'#'+dest);
    }
   }
   await selectDept(-1);
   for(const [view,v] of [['trend','area'],['mix','bars'],['mix','tiles']]){
     await choose(view,v);
     for(const i of [0,1,2,3,4]){
      const item=widget(view).locator(v==='tiles'?'.ga-tiles button':'.ga-bars button').nth(i);
      const dep=await widget(view).locator('.ga-bars button').nth(i).getAttribute('data-ga-dept');
      await item.click();await el('[data-ga-scope="'+dep+'"]').waitFor();pass(route,view+' '+v+' '+i,'Department '+dep);await selectDept(-1);
     }
   }
   await choose('trend','line');
   const dots=widget('trend').locator('circle[data-snapshot]');
   for(let k=0;k<await dots.count();k++){
    const dot=dots.nth(k);
    await dot.dispatchEvent('click');
    assert.equal(await dot.getAttribute('data-selected'),'');
    const close=el('.ga-snapshot [data-snapshot-close]');await close.click();await close.waitFor({state:'hidden'});
    pass(route,'Line chart marker '+k,'Snapshot and close');
   }
   console.log('Chart navigation',route,width,results.length);save();
  }
 }finally{await ctx.close()}
}
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME});
try{for(const width of [1360,390]){try{await run(browser,width)}catch(e){errors.push([width,e.message]);console.error(e)}}}
finally{console.log('Checked',results.length,results.slice(-1),'errors',errors.length);save();await browser.close()}
assert.deepEqual(errors,[])})().catch(e=>{console.error(e);process.exitCode=1});
