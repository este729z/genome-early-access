'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const base=process.argv[2], browser=await chromium.launch({executablePath:process.env.CHROME});
 try{
 const page=await browser.newPage({viewport:{width:1280,height:780},serviceWorkers:'block'});
 const $=s=>page.locator(s);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(10000);
 const shots=async name=>{
   if(!process.env.PREVIEW_SHOTS)return;
   const jpeg=await page.screenshot({type:'jpeg',quality:66,animations:'disabled'});
   for(const part of jpeg.toString('base64').match(/.{1,5100}/g)) console.log('WS_SHOT_'+name+' '+part);
 };
 await page.goto(base+'#mine');
 await page.setInputFiles('#choose',[
  ['Design.txt','Based on Budget.txt and Plan.txt.'],
  ['Budget.txt','Review Decision.txt before funding.'],
  ['Decision.txt','Conditions of the design review.'],
  ['Plan.txt','Budget.txt has the capital plan.'],
  ['Approval.txt','Use Design.txt along with Budget.txt.']
 ].map(([name,text])=>({name,mimeType:'text/plain',buffer:Buffer.from(text)})));
 await page.waitForURL('**/#mine-explore');
 await $('#gnav [data-nav="atlas"]').click();
 const lens=$('#results .rel-lens').first();
 await lens.waitFor();
 await page.evaluate(()=>document.fonts.ready);
 for(const [width,height] of [[1280,780],[1440,900],[1024,768],[768,1024],[390,844]]){
   await page.setViewportSize({width,height});
   const size=await page.evaluate(()=>Object.fromEntries(['main','#browse','.dx-grid','.dx-main','#results','#results .rel-lens','#results .rel-stage','#results .av-flow','#results .av-sketch','#dxSelection'].map(q=>{let e=document.querySelector(q);if(!e)return [q,[]];let r=e.getBoundingClientRect();return [q,[r.left,r.top,r.width,r.height,e.scrollWidth].map(Math.round)]})));
   console.log('WIDTH',width,JSON.stringify(size));
   if([1280,390].includes(width)){await shots('start'+width);await lens.evaluate(e=>e.scrollIntoView({block:'start'}));await shots('map'+width)}
   await page.evaluate(()=>{document.querySelector('main').scrollTop=0;window.scrollTo(0,0)});
 }
 await page.setViewportSize({width:1280,height:780});
 await page.goto(base+'#atlas');
 await $('.atlas-map').waitFor();
 await shots('demo');
 console.log('DEMO',await page.evaluate(()=>JSON.stringify(['main','.atlas-scroll','.atlas-map','.rel-lens'].map(q=>{let e=document.querySelector(q);return [q,e?.clientWidth,e?.scrollWidth]}))));
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
