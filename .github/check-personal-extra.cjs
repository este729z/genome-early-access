'use strict';
// CHROME=... AUDIT_OUT=extra.json node check-personal-extra.cjs http://127.0.0.1:8047/
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.argv[2], results=[], errors=[], inventory=[];
const pass=(test,detail)=>{results.push({test,detail});console.log('Verified',test,detail)};
const textFiles=[
  ['Budget.txt','See Contract.txt for the settlement terms.'],
  ['Contract.txt','Settlement is due on 2027-06-30.'],
  ['Minutes.txt','Use Budget.txt for the proposed cost.'],
  ['Forecast.txt','Review Minutes.txt before approval.']
];
const archive=[
  ['Draft.txt','Workshop summary from the opening session.'],
  ['Copy.txt','Workshop summary from the opening session.'],
  ['Agenda.txt','Opening session with the product team.'],
  ['Overview.txt','A description of the demonstration workspace.']
];
async function main(){
  assert(base.endsWith('/'));
  const browser=await chromium.launch({executablePath:process.env.CHROME});
  const ctx=await browser.newContext({serviceWorkers:'block',acceptDownloads:false,reducedMotion:'reduce',viewport:{width:1360,height:830}});
  await ctx.route('**/*',route=>{
    const r=route.request();
    return r.url().split('#')[0]===base&&r.method()==='GET'&&r.isNavigationRequest()?route.continue():route.fulfill({status:204});
  });
  async function fixture(name,files,run){
    const p=await ctx.newPage(), q=s=>p.locator(s);
    const own=action=>q('[data-own="'+action+'"]');
    const show=async el=>{
      await el.waitFor({state:'attached'});
      await el.evaluate(e=>{for(let x=e.parentElement;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true});
      await el.waitFor({state:'visible'});
      return el;
    };
    const click=async el=>{await show(el);await el.click()};
    const nav=async key=>{
      const link=q('#gnav [data-nav="'+key+'"]');
      await link.click();
      await q('#gnav [data-nav="'+key+'"][aria-current="page"]').waitFor();
    };
    p.setDefaultTimeout(3800);
    p.on('pageerror',e=>errors.push({name,error:e.message}));
    p.on('dialog',d=>d.dismiss().catch(()=>{}));
    try{
      await p.goto(base+'#mine');
      await q('#choose').waitFor({state:'attached'});
      // No disk access. An in-memory FileList supplies stable old dates, directory
      // paths and byte-identical content unavailable in the first flat selection.
      if(!files.length){await run({p,q,click,own,nav,show});return}
      await p.evaluate(entries=>{
        const data=new DataTransfer();
        for(const [path,body] of entries){
          const f=new File([body],path.split('/').at(-1),{type:'text/plain',lastModified:Date.UTC(2010,0,2)});
          if(path.includes('/'))Object.defineProperty(f,'webkitRelativePath',{value:path});
          data.items.add(f);
        }
        const input=document.querySelector(entries[0][0].includes('/')?'#dirs':'#choose');
        input.files=data.files;input.dispatchEvent(new Event('change',{bubbles:true}));
      },files);
      await q('#browse #results .dx-entry').first().waitFor();
      await run({p,q,click,own,nav,show});
    } catch(e) {
      const detail=(await q('main').innerText({timeout:600}).catch(()=>'' )).slice(-450);
      errors.push({name,error:String(e.message).slice(0,300),at:p.url().split('#')[1],detail});
    } finally {await p.close();}
  }
  try{
    for(const files of [[],textFiles])await fixture('Skip navigation',files,async({p,q,nav})=>{
      if(files.length)await nav('home');
      const skip=q('button.skip');
      await skip.focus();
      assert(await skip.evaluate(e=>e===document.activeElement));
      await p.keyboard.press('Enter');
      assert(await q('main').evaluate(e=>e===document.activeElement));
      pass('Skip navigation',files.length?'Files loaded, focus reached main':'Empty workspace, focus reached main');
    });
    await fixture('Ask about filtered files',textFiles,async({p,q})=>{
      await q('#find').fill('nonmatching-test-query');
      await q('#find').press('Enter');
      const ask=q('#dxAsk[data-own="investigateList:ask"]');
      await q('#dxAsk[data-own="investigateList:ask"]:disabled').waitFor();
      assert.match(await ask.innerText(),/0 files/);
      await q('#find').fill('Budget');
      await q('#find').press('Enter');
      await q('#dxAsk[data-own="investigateList:ask"]:enabled').waitFor();
      const label=await ask.innerText();
      assert.match(label,/Ask about [1-4] files?/);
      await ask.click();
      await p.waitForURL(base+'#mine-ask');
      assert(await q('#localQuery').evaluate(e=>e===document.activeElement));
      pass('Filtered Ask',label+' focused Ask after an empty search was disabled');
    });
    await fixture('Atlas destination',textFiles,async({q,click,nav})=>{
      await nav('atlas');
      await click(q('#browse [data-trace]').first());
      await click(q('#browse [data-direction-choice="out"]').first());
      const choices=q('#browse [data-reachable]');
      if(await choices.count())await click(choices.first());
      const dest=q('#browse select[data-destination]').first();
      await dest.waitFor();
      const contract=dest.locator('option').filter({hasText:'Contract.txt'});
      assert.equal(await contract.count(),1);
      const value=await contract.getAttribute('value');
      await dest.selectOption(value);
      const trail=q('#browse .rel-trail[data-direction="out"][data-target="'+value+'"]');
      await trail.waitFor();
      assert.equal(await dest.inputValue(),value);
      const stop=trail.locator('[data-route-stop]');
      assert.equal(await stop.count(),2);
      assert.match(await stop.first().innerText(),/Budget\.txt/);
      assert.match(await stop.last().innerText(),/Contract\.txt/);
      pass('Atlas destination','Outgoing path from Budget.txt to Contract.txt in one link');
    });
    await fixture('Folder navigation',[['Workspace/North/Brief.txt','North'],['Workspace/South/Plan.txt','South']],async({q,click,own})=>{
      const current=q('#dxPath [aria-current="location"]');
      const root=await current.innerText();
      await click(q('#results .dx-entry[data-own^="dxGo:"]').first());
      const child=await current.innerText();
      assert.notEqual(child,root);
      for(const [action,expected] of [['dxBack',root],['dxNext',child],['dxUp',root]]){
        await click(own(action));assert.equal(await current.innerText(),expected);
        pass(action,expected);
      }
    });
    await fixture('Notebook',textFiles,async({q,click,own,nav})=>{
      await nav('home');
      await click(q('#cxHome [data-own="askLocal:deadlines"]:visible').first());
      await click(own('pinQuestion').first());
      await nav('saved');
      const search=q('#nbSearch'),rows=q('#cxPage .nbRow:visible');
      await rows.first().waitFor();
      await search.click();await search.fill('nonmatching-test-query');
      assert.equal(await rows.count(),0);
      await search.fill('');await rows.first().waitFor();
      pass('nbSearch','Pinned question disappeared under a no-match filter and returned after clearing it');
    });
    await fixture('Matching contents',archive,async({q,click,own,nav})=>{
      await nav('analytics');
      const pick=q('#fileAnalytics [data-own^="gaPick:"]').filter({hasText:'Matching contents'}).first();
      await click(pick);
      const chosen=q('#fileAnalytics .ga-selection');
      assert.match(await chosen.innerText(),/2 of 4 files/);
      pass('Matching contents','Two files with identical bytes out of four');
      await click(own('gaPin:0').first());
      const other=q('#fileAnalytics [data-own^="gaPick:"]').filter({hasText:'Full text checked'}).first();
      await click(other);await click(pick);
      const compared=await q('#fileAnalytics .ga-compare').innerText();
      assert.match(compared,/Matching contents/i);
      pass('Matching contents while comparing groups',compared.slice(0,130));
    });
    await fixture('Atlas jumps',textFiles,async({q,click,nav})=>{
      await nav('atlas');
      for(const [action,cls] of [['in','.rel-in'],['out','.rel-out'],['far','.rel-ring']]){
        await click(q('#browse [data-atlas-jump="'+action+'"]:enabled').first());
        assert(await q('#browse '+cls).first().evaluate(el=>el===document.activeElement));
        pass('Atlas '+action,'Keyboard focus reached '+cls);
      }
    });
    await fixture('Storage planner',archive,async({q,click,own})=>{
      const picks=q('#results [data-own^="dxPick:"]');
      assert.equal(await picks.count(),4);
      for(let i=0;i<4;i++)await click(picks.nth(i));
      await click(own('dxStudy').first());
      await click(q('[data-decision="life"]').first());
      for(const [strategy,kind,heading] of [['Archive','movedIds','Proposed transfers'],['Consolidate','removedIds','Consolidation candidates']]){
        await click(q('[data-life-scenario="'+strategy+'"]').first());
        const trigger=q('[data-life-files="'+kind+'"]').first();
        inventory.push({strategy,label:await trigger.getAttribute('aria-label')});
        if(!await trigger.isEnabled()){errors.push({name:strategy,error:'No applicable file in synthetic fixture'});continue}
        await click(trigger);
        const detail=q('[data-life-detail]');
        assert((await detail.innerText()).includes(heading));
        const count=await detail.locator('[data-life-file]').count();
        assert(count>0);pass(kind,heading+' '+count);
      }
    });
  } finally{
    const report={surface:'Personal conditional controls',summary:{verified:results.length,errors:errors.length},results,inventory,errors};
    console.log(JSON.stringify(report));
    if(process.env.AUDIT_OUT)fs.writeFileSync(process.env.AUDIT_OUT,JSON.stringify(report));
    if(errors.length)process.exitCode=1;
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
