'use strict';
// CHROME=/path/to/chrome AUDIT_OUT=personal.json node audit-personal.cjs http://localhost:8080/
const { chromium } = require('playwright-core');
const { readFileSync, writeFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const base = process.argv[2];
const replayPath = process.env.AUDIT_REPLAY;
const norm = key => key.replace(/https?:\/\/127\.0\.0\.1:(18082|8080)\//g,'local-$1/').replace(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)? UTC/g,'fixture date');
if(base==='--compact') {
  const rows=JSON.parse(readFileSync(process.argv[3],'utf8')).results;
  const redo=new Map();
  for(let i=0;i<rows.length;i++) {
    const row=rows[i];
    if(row.status==='checked'||row.reason==='disabled') continue;
    let path=row.path||[];
    if(row.reason==='depth limit'&&!path.length) {
      // In the original report, discovery synchronously appended the newly
      // discovered skip rows followed by the button which revealed them.
      let j=i+1;while(rows[j]?.status==='skipped')j++;
      const parent=rows[j];
      assert(parent.route===row.route&&parent.fixture===row.fixture&&parent.path.length===2);
      path=[...parent.path,parent.key];
    }
    const key=norm(row.key);
    const id=JSON.stringify([row.fixture,key]);
    if(!redo.has(id)) redo.set(id,[row.fixture,row.route,path.map(norm),key,row.status]);
  }
  const data=JSON.stringify([...redo.values()]);
  assert(!/https?:\/\/(?!github\.com\/este729z\/genome-early-access|este729z\.github\.io)/.test(data));
  process.stdout.write(data);
  return;
}
const routes = ['mine','connections','download', ...'explore atlas ask saved investigations insights analytics pilot history assessments reports'.split(' ').map(k => 'mine-' + k)];
const sample = [
  ['Budget.txt','See Contract.txt for the settlement terms.'],
  ['Contract.txt','Settlement is due on 2027-06-30.'],
  ['Minutes.txt','Use Budget.txt for the proposed cost.'],
  ['Forecast.txt','Review Minutes.txt before approval.'],
].map(([name,text]) => ({name,mimeType:'text/plain',buffer:Buffer.from(text)}));
const jobs = [], seen = new Set(), results = [], inventory = [], fatal = [];
const firstLine = e => String(e.message || e).split('\n')[0].slice(0,160);
const keyFor = (sampled,c) => JSON.stringify([sampled,c.key]);
const summarize = () => ({
  attempted:results.filter(r => r.clicked).length,
  checked:results.filter(r => r.status==='checked').length,
  failed:results.filter(r => r.status==='failed').length,
  timeout:results.filter(r => r.status==='timeout').length,
  retries:results.filter(r => r.retry).length,
  keyboard:results.filter(r=>r.keyboard).length,
  opened:results.filter(r=>r.opened).length,
  changes:results.filter(r=>r.reason==='visible state changed').length,
  skipped:results.filter(r => r.status==='skipped').length,
  review:results.filter(r => r.status==='review').length,
  discovered:seen.size, inventoryErrors:fatal.length
});
function save() {
  if (process.env.AUDIT_OUT) writeFileSync(process.env.AUDIT_OUT,
    JSON.stringify({surface:'personal',summary:summarize(),inventory,fatal,results}));
}

// Discover rendered controls incl. nested dialogs. Repeated copies of the same
// named action are counted once per fixture, with distinct destinations retained.
function scan() {
  const root = document.querySelector('dialog[open]') || document.body;
  const controls = [];
  const selector = 'button,a[href],summary,select,input:not([type=hidden]),textarea,[role=button],[role=tab],[role=link]';
  document.querySelectorAll('[data-audit-id]').forEach(e => e.removeAttribute('data-audit-id'));
  const state = [];
  for (const el of root.querySelectorAll(selector)) {
    if (!el.getClientRects().length || getComputedStyle(el).visibility!=='visible' || el.closest('[inert]')) continue;
    const name = (el.getAttribute('aria-label') || el.innerText || el.title || el.placeholder || el.id || el.type || el.tagName).replace(/\s+/g,' ').trim().slice(0,88);
    const data = [...el.attributes].filter(a => a.name.startsWith('data-')).map(a => a.name.slice(5)+'='+a.value).join('|');
    const href = el.getAttribute('href') || '';
    const key = [el.id,data,href,name].filter(Boolean).join(' ').slice(0,260);
    const index = controls.length;
    el.dataset.auditId = index;
    const route = el.dataset.to || (el.dataset.own?.startsWith('cxPick:') ? 'connections-'+el.dataset.own.slice(7) : '');
    const current = el.matches('[aria-current=page],[aria-selected=true],[aria-pressed=true],:checked');
    const disabled = el.matches(':disabled,[aria-disabled=true]');
    const field = el.tagName==='TEXTAREA' || (el.tagName==='INPUT' && ['search','text'].includes(el.type));
    controls.push({index,key,name,href,route,disabled,current,field,tag:el.tagName,nav:el.dataset.nav});
    state.push([key,current,disabled,el.getAttribute('aria-expanded'),el.checked,el.value,el.parentElement?.open]);
  }
  const marks=[...root.querySelectorAll('[aria-selected=true],[aria-current],[data-picked=true],.active,.selected,.highlight,mark')].map(x=>[x.id,x.className?.baseVal||x.className,x.textContent.slice(0,48)]);
  return {controls,hash:location.hash,signature:JSON.stringify([root.innerText,state,root.id,marks]),
    scrolls:window.auditScrolls, moved:document.activeElement!==window.auditTarget&&document.activeElement!==document.body,
    targetIndex:window.auditTarget?.dataset.auditId,
    focus:document.activeElement?.id || document.activeElement?.tagName,
    active:document.querySelector('#gnav [aria-current="page"]')?.dataset.nav,
    activeField:document.activeElement?.matches('input,select,textarea,[contenteditable=true]'),
    native:window.auditNative,clicks:window.auditClicks};
}
function enqueue(fixture, route, path, list) {
  if(replayPath)return;
  for (const c of list) {
    const id = keyFor(fixture,c)+(c.disabled?'|disabled':'')+(path.length>2?'|depth':'');
    if(path.length>2&&seen.has(keyFor(fixture,c))) continue;
    if (seen.has(id)) continue;
    seen.add(id);
    if (c.disabled || path.length>2 || (c.href && !/^(#|https?:|\.\.?\/|[\w-]+\.html)/.test(c.href))) {
      results.push({fixture,route,key:c.key,path,status:'skipped',reason:c.disabled?'disabled':path.length>2?'depth limit':'non-web protocol'});
    } else jobs.push({fixture,route,path,c});
  }
}
async function run() {
  assert(base && base.endsWith('/'),'Supply the Pages URL ending in /');
  const browser = await chromium.launch({executablePath:process.env.CHROME});
  try {
    const probe = await browser.newContext();
    const response = await probe.request.get(base);
    assert.equal(response.status(), 200);
    const html = await response.body();
    await probe.close();
    if(replayPath){
      for(const [fixture,route,path,key,prior] of JSON.parse(readFileSync(replayPath,'utf8'))) {
        seen.add(JSON.stringify([fixture,key]));
        jobs.push({fixture,route,path,c:{key},prior});
      }
    }
    const queue = replayPath ? [] : routes.flatMap(route => ['empty','files'].map(fixture => ({route,fixture,path:[]})));
    async function worker() {
      const context = await browser.newContext({serviceWorkers:'block',acceptDownloads:false,
        viewport:{width:1360,height:830},reducedMotion:'reduce'});
      context.setDefaultTimeout(2400);
      let events = [], errors = [];
      // Serve the exact entry document in memory. No form submissions, installer
      // downloads, connector traffic, clipboard writes, or native pickers escape.
      await context.route('**/*', route => {
        const req = route.request(), url = req.url();
        if (req.method()==='GET' && url.split('#')[0]===base && req.isNavigationRequest())
          return ['localhost','127.0.0.1'].includes(new URL(base).hostname) ? route.continue()
            : route.fulfill({contentType:'text/html; charset=utf-8',body:html});
        if (req.isNavigationRequest()) events.push(url.split('#')[0]);
        return route.fulfill({status:204});
      });
      await context.addInitScript(() => {
        try { localStorage.clear(); sessionStorage.clear(); } catch {}
        window.auditNative=[]; window.auditClicks=0; window.auditScrolls=0;
        const scroll=Element.prototype.scrollIntoView;
        Element.prototype.scrollIntoView=function(...args) {window.auditScrolls++;return scroll.apply(this,args)};
        document.addEventListener('click', e => { if(e.isTrusted) window.auditClicks++; }, true);
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{async writeText(){window.auditNative.push('copy')}}});
        window.print=()=>window.auditNative.push('print');
        for(const method of ['showDirectoryPicker','showOpenFilePicker','showSaveFilePicker'])
          if(method in window) window[method]=async()=>{window.auditNative.push(method);throw new DOMException('Cancelled','AbortError')};
      });
      const lookup=(before,key)=>before.controls.find(el=>norm(el.key)===norm(key));
      const activate = async (page, c, row) => {
        const el = page.locator('[data-audit-id="'+c.index+'"]');
        let before;
        const prep=await el.evaluate(e=>{
          window.auditTarget=e;
          const chain=[];
          for(let d=e.parentElement;d;d=d.parentElement)
            if(d.tagName==='DETAILS'&&!d.open&&!d.querySelector(':scope>summary')?.contains(e)) chain.unshift(d);
          for(const d of chain)d.open=true;
          const rect=e.getBoundingClientRect();
          return {opened:chain.length,visible:e.checkVisibility()&&rect.width>0&&rect.height>0,
            keyboard:rect.left+rect.width<0||rect.top+rect.height<0&&getComputedStyle(e).position==='fixed'||rect.width<=1||rect.height<=1,
            label:(e.innerText||e.textContent||e.title||e.id||e.tagName).trim().replace(/\s+/g,' ').slice(0,74)};
        });
        if(row) {
          row.label=prep.label;
          if(prep.opened)row.opened=prep.opened;
          if(!prep.visible) {row.status='skipped';row.reason='not rendered after opening disclosures';return null}
          if(c.key.startsWith('own=askLocal:manual')&&await page.locator('#localQuery').isVisible())
            await page.locator('#localQuery').fill('Which files mention Budget.txt?');
          before=await page.evaluate(scan);
        }
        const item=row?page.locator('[data-audit-id="'+before.targetIndex+'"]'):el;
        if(prep.keyboard||row?.retry) {
          await item.focus();
          assert(await item.evaluate(e=>e===document.activeElement),'Control not keyboard-focusable');
          await item.press(c.tag==='SUMMARY'||c.tag==='BUTTON'?'Space':'Enter');
          if(row)row.keyboard=true;
        } else await item.click({timeout:1100});
        if (row) row.clicked=true;
        if(c.field && await item.isEditable({timeout:300}).catch(()=>false))
          await item.fill(c.key.includes('cxFind')?'S3':'Budget');
        if(c.tag==='SELECT') {
          await page.keyboard.press('Escape');
          const next = await item.evaluate(s => Array.from(s.options).find(o=>!o.selected&&!o.disabled)?.value);
          if(next!==undefined) await item.selectOption(next);
        }
        await page.waitForTimeout(row?65:40);
        return before;
      };
      for (;;) {
        const job = queue.shift() || jobs.shift();
        if(!job) break;
        const {route,fixture,path,c} = job;
        const row = {fixture,route,key:c?.key,path,prior:job.prior,retry:job.retry};
        let retry=false;
        const page = await context.newPage();
        events=[]; errors=[];
        page.on('pageerror', e=>errors.push(firstLine(e)));
        page.on('filechooser',()=>events.push('file chooser'));
        page.on('dialog',d=>{ events.push('dialog '+d.type()); d.dismiss().catch(()=>{}); });
        page.on('download',d=>{ events.push('download '+d.suggestedFilename()); d.cancel().catch(()=>{}); });
        try {
          await page.goto(base+'#mine',{waitUntil:'domcontentloaded',timeout:7000});
          if(fixture==='files') {
            await page.setInputFiles('#choose',sample);
            await page.locator('#browse [data-own^="dxPick:"]').first().waitFor();
          }
          await page.evaluate(route=>{location.hash=route},route);
          const active=route==='mine'?'home':route==='connections'?'connect':route.replace(/^mine-/,'');
          await page.locator('#gnav [data-nav="'+active+'"][aria-current="page"]').waitFor({state:'attached'});
          await page.waitForTimeout(55);
          let before=await page.evaluate(scan);
          if(!c) {
            inventory.push({route,fixture,visible:before.controls.length});
            enqueue(fixture,route,[],before.controls);
            if(errors.length) throw Error(errors.join(', '));
            continue;
          }
          for(const key of path) {
            const prior=lookup(before,key);
            assert(prior,'Cannot replay '+key);
            await activate(page,prior);
            before=await page.evaluate(scan);
          }
          const target=lookup(before,c.key);
          assert(target,'Control missing on replay');
          events=[];
          Object.assign(c,target);
          before=await activate(page,target,row);
          if(!before)continue;
          let after=await page.evaluate(scan);
          let expected=c.href.startsWith('#')?c.href:c.route?'#'+c.route:'';
          const dest=c.href?new URL(c.href,base):null;
          if(dest?.hash && dest.href.split('#')[0]===base) expected=dest.hash;
          const external=dest&&!expected?dest.href.split('#')[0]:'';
          if((external&&!events.includes(external)) || (expected&&after.hash!==expected) ||
              (!events.length && before.signature===after.signature && !c.current)) {
            await page.waitForTimeout(180);
            after=await page.evaluate(scan);
          }
          if(errors.length) throw Error(errors.join(', '));
          assert(after.clicks>before.clicks,'Trusted click event missing');
          row.status='checked';
          if(external) {
            assert(events.includes(external),'Missing intercepted target '+external);
            row.reason='intercepted '+external;
          } else if(expected) {
            assert.equal(after.hash,expected,'Expected '+expected+' got '+after.hash);
            if(c.nav) assert.equal(after.active,c.nav,'Wrong active navigation');
            row.reason=after.hash;
          } else if(events.length) row.reason=events.join(', ');
          else if(after.native.length>before.native.length) row.reason=after.native.at(-1);
          else if(after.hash!==before.hash) row.reason=after.hash;
          else if(after.signature!==before.signature) row.reason='visible state changed';
          else if(after.scrolls>before.scrolls) row.reason='app scrolled to target';
          else if(after.moved && before.focus!==after.focus) row.reason='focus moved to '+after.focus;
          else if(after.activeField && before.focus!==after.focus) row.reason='field focused';
          else if(c.current) row.reason='selected state retained';
          else {row.status='review';row.reason='no observable change';}
          if(/^#(mine|connections|download)(-|$)/.test(after.hash))
            enqueue(fixture,route,[...path,c.key],after.controls);
        } catch(e) {
          if(c) {
            row.status=e.name==='TimeoutError'?'timeout':'failed';
            row.reason=firstLine(e);
            row.detail=String(e.message).split('\n').filter(l=>/intercept|not visible|not enabled|outside|locator resolved/.test(l))[0]?.slice(0,150);
            if(!job.retry) { retry=true; jobs.unshift({...job,retry:row.status+': '+row.reason}); }
          }
          else fatal.push({...row,reason:firstLine(e)});
        } finally {
          if(c&&!retry) results.push(row);
          await Promise.all(context.pages().map(p=>p.close().catch(()=>{})));
          if(results.length && results.length%100===0) {save();console.log('Personal progress',summarize(),jobs.length,'queued');}
        }
      }
      await context.close();
    }
    await Promise.all(Array.from({length:replayPath?5:4},worker));
  } finally {
    save();
    console.log('Personal controls',JSON.stringify(summarize()));
    console.log('Inventory',JSON.stringify(inventory),'Errors',JSON.stringify(fatal));
    for(const kind of ['failed','timeout','review','skipped']) console.log(kind,JSON.stringify(results.filter(r=>r.status===kind).slice(0,12)));
    await browser.close();
  }
  if(fatal.length || results.some(r=>['failed','timeout'].includes(r.status))) process.exitCode=1;
}
run().catch(e=>{console.error(e);process.exitCode=1});
