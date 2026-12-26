'use strict';
// CHROME=... AUDIT_OUT=compare.json node check-compare.cjs http://127.0.0.1:8047/
const {chromium}=require('playwright-core'), assert=require('node:assert/strict'), fs=require('node:fs');
const base=process.argv[2], results=[],errors=[];
const files={
  'Memo.txt':'The memo quotes "Common.txt" for policy and "Left.txt" for dates.',
  'Review.txt':'The review quotes "Common.txt" for policy and "Right.txt" for costs.',
  'Bridge.txt':'The brief links "Left.txt" to "Right.txt" for joint review.',
  'Common.txt':'General policy for the workshop.',
  'Left.txt':'The workshop is due on 2030-05-06.',
  'Right.txt':'Workshop cost estimates.'
};
const pass=(test,detail)=>{results.push({test,detail});console.log('Verified',test,detail)};
async function main(){
  assert(base.endsWith('/'));
  const browser=await chromium.launch({executablePath:process.env.CHROME});
  const ctx=await browser.newContext({serviceWorkers:'block',acceptDownloads:false,reducedMotion:'reduce',viewport:{width:1360,height:830}});
  await ctx.route('**/*',r=>r.request().isNavigationRequest()&&r.request().method()==='GET'&&r.request().url().split('#')[0]===base?r.continue():r.fulfill({status:204}));
  async function fixture(label,nav,test){
    const p=await ctx.newPage(), q=s=>p.locator(s);
    p.setDefaultTimeout(4300);
    p.on('pageerror',e=>errors.push({label,error:e.message}));
    try{
      await p.goto(base+'#mine');
      await p.setInputFiles('#choose',Object.entries(files).map(([name,body])=>({name,mimeType:'text/plain',buffer:Buffer.from(body)})));
      await q('#browse [data-own^="dxPick:"]').first().waitFor();
      await q('#gnav [data-nav="'+nav+'"]').click();
      await p.waitForURL(base+'#mine-'+nav);
      await test(p,q);
    }catch(e){
      const context=await q(nav==='ask'?'#localAsk':'#browse').innerText({timeout:450}).catch(()=>'');
      errors.push({label,error:String(e.message).slice(0,320),line:e.stack?.split('\n').find(l=>l.includes('check-compare.cjs')),context:context.slice(0,420)});
    }finally{await p.close()}
  }
  try{
    for(const incoming of [false,true]){
      const mode=incoming?'Citing':'Cited';
      const query=incoming?'Which files cite both "Left.txt" and "Right.txt"?':'Compare references in "Memo.txt" and "Review.txt"';
      const expected=incoming?{both:'Bridge.txt',left:'Memo.txt',right:'Review.txt'}:{both:'Common.txt',left:'Left.txt',right:'Right.txt'};
      for(const filter of ['all','both','left','right']){
        await fixture(mode+' '+filter,'ask',async(p,q)=>{
          const own=action=>q('#localAsk [data-own="'+action+'"]');
          await q('#localQuery').fill(query);
          await own('askLocal:manual').click();
          const table=q('#localAnswer .ax-sc');
          await table.waitFor();
          assert.equal(await table.locator('thead th').first().innerText(),mode+' file');
          assert.equal(await table.locator('.ax-sc-btn').count(),4);
          const expectedFiles=filter==='all'?Object.values(expected):[expected[filter]];
          const control=own('compareFilter:'+filter);
          await control.click();
          assert.equal(await control.getAttribute('aria-pressed'),'true');
          const rows=table.locator('tbody tr');
          const names=await rows.locator('th').allInnerTexts();
          assert.deepEqual(names.sort(),expectedFiles.sort());
          for(const name of names){
            const row=rows.filter({hasText:name});
            const sides=name===expected.both?[0,1]:name===expected.left?[0]:[1];
            assert.equal(await row.locator('button').count(),sides.length);
            for(const side of sides){
              const btn=row.locator('td').nth(side).locator('button');
              const id=(await btn.getAttribute('data-own')).split(':')[1];
              const doc=(await table.locator('thead th').nth(side+1).innerText()).trim();
              const [from,to]=incoming?[name,doc]:[doc,name];
              assert.equal(await btn.getAttribute('aria-label'),'Evidence: '+to+' in '+from);
              await btn.click();
              const proof=q('#localAnswer [data-path-row="'+id+'"]');
              assert(await proof.evaluate(el=>el===document.activeElement));
              const text=await proof.innerText();
              assert(text.includes(from)&&text.includes(to),'Wrong evidence '+text);
              pass(mode+' '+filter+' evidence',from+' → '+to);
            }
          }
          await own('compareAsk:'+filter).click();
          assert(await q('#localQuery').evaluate(el=>el===document.activeElement&&!el.value));
          assert.equal(await q('#dxAskLabel').innerText(),'Ask about '+names.length+' chosen file'+(names.length===1?'':'s'));
          await q('#dxAskMode .asScope summary').click();
          await q('#askScopeList .asName').first().waitFor();
          assert.deepEqual((await q('#askScopeList .asName').allInnerTexts()).sort(),expectedFiles);
          pass(mode+' '+filter+' filter and Ask scope',names.join(', '));
        });
      }
    }
    await fixture('Suggested comparison','ask',async(p,q)=>{
      const example=q('#localSuggestions [data-own="compareExample"]');
      const question=await example.innerText();
      await example.click();
      if(!await q('#localAnswer .ax-sc').isVisible())await q('#localAsk [data-own="askLocal:manual"]').click();
      await q('#localAnswer .ax-sc').waitFor();
      assert.equal(await q('#localQuery').inputValue(),question);
      pass('Suggested comparison',question);
    });
    await fixture('Atlas shared sources','atlas',async(p,q)=>{
      const lens=q('#browse .rel-lens[data-lens="files"]');
      const center=lens.locator('select[data-center]');
      const select=async name=>center.selectOption(await center.locator('option').filter({hasText:name}).first().getAttribute('value'));
      await select('Memo.txt');
      const reveal=async name=>{
        const shared=lens.locator('.ax-shared');
        if(!await shared.evaluate(e=>e.open))await shared.locator(':scope>summary').click();
        const peer=shared.locator('.ax-sh-peer').filter({has: q('.ax-sh-name').filter({hasText:name})});
        if(!await peer.evaluate(e=>e.open))await peer.locator(':scope>summary').click();
        return peer;
      };
      const review=await reveal('Review.txt');
      assert.match(await review.locator('.ax-sh-n').innerText(),/1 of 2 shared/);
      assert.equal(await review.locator('.ax-sh-th strong').innerText(),'Common.txt');
      for(const [i,doc] of ['Memo.txt','Review.txt'].entries()){
        const proof=review.locator('.ax-sh-cmp .rel-record').nth(i);
        assert.match(await proof.innerText(),/Common\.txt/);
        await proof.click();
        const dialog=q('#detail[open]');
        await dialog.waitFor();
        const text=await dialog.innerText();
        assert(text.includes(doc)&&text.includes('Common.txt'),'Wrong shared-file evidence '+text);
        await p.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
        pass('Atlas original passage',doc+' → Common.txt');
      }
      await review.locator('.ax-sh-ph .ax-sh-go').click();
      assert((await lens.locator('.rel-hub').innerText()).includes('Review.txt'));
      pass('Atlas peer center','Review.txt');
      const memo=await reveal('Memo.txt');
      await memo.locator('.ax-sh-th .ax-sh-go').click();
      assert((await lens.locator('.rel-hub').innerText()).includes('Common.txt'));
      pass('Atlas source center','Common.txt');
    });
  }finally{
    const report={summary:{verified:results.length,errors:errors.length},results,errors};
    if(process.env.AUDIT_OUT)fs.writeFileSync(process.env.AUDIT_OUT,JSON.stringify(report));
    console.log(JSON.stringify(report));
    if(errors.length)process.exitCode=1;
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
