'use strict';
// Exercise intrinsic button behavior and the delegated handlers on every demo route.
// Use a fresh rendering before each action. Never send selected files or submit forms to other origins.
const {chromium}=require('playwright-core');
const fs=require('node:fs');
const source=process.argv[2],out=process.env.AUDIT_OUT;
const offline=process.env.CHECK_DEMO_OFFLINE==='1', phone=process.env.CHECK_DEMO_PHONE==='1';
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROME});
 const records=[],errors=[],seen=new Set(),queue=[],coverage=[],external=new Set();
 const demo=/^#(?:start|home|demo|cases|case|history|atlas|radar|how|source|sources|folders|flow|ask|ai)(?:-|$)/;
 function add(hash){if(demo.test(hash)&&!seen.has(hash)){seen.add(hash);queue.push(hash)}}
 const range=(p,n)=>Array.from({length:n},(_,i)=>p+'-'+i);
 for(const hash of ['start','demo','home','cases','sources','how','ask','ai','atlas','radar',...range('source',12),...range('case',10),...range('history',3),...range('atlas',12)])add('#'+hash);
 for(const i of [...Array(10).keys()])queue.push('#ask|case'+i);
 for(const i of [...Array(7).keys()])queue.push('#ask|prompt'+i);
 for(const hash of ['#demo','#home'])queue.push(hash+'|bars',hash+'|matrix');
 for(const i of [...Array(5).keys()])queue.push('#home|dept'+i,'#home|source'+i);
 const summary=()=>Object.fromEntries(['passed','review','blocked','error','inactive','linked'].map(state=>[state,records.filter(x=>x.state===state).length]));
 const save=()=>fs.writeFileSync(out,JSON.stringify({summary:summary(),coverage,records,errors,external:[...external]}));
 async function work(id){
  let base=source,disconnect=null;
  if(offline&&new URL(source).hostname==='127.0.0.1'){
   const server=require('node:http').createServer(async(req,res)=>{
     try{
      const url=new URL(req.url,source);
      if(url.origin!==new URL(source).origin)return res.writeHead(400).end();
      const r=await fetch(url,{redirect:'error'});
      res.writeHead(r.status,{'content-type':r.headers.get('content-type')});
      res.end(Buffer.from(await r.arrayBuffer()));
     }catch{res.writeHead(502).end()}
   });
   server.listen(0,'127.0.0.1');
   await require('node:events').once(server,'listening');server.unref();
   base='http://127.0.0.1:'+server.address().port+'/';
   disconnect=()=>{server.close();server.closeAllConnections();console.log('Worker transport closed',id)};
  }
  const ctx=await browser.newContext({serviceWorkers:offline?'allow':'block',viewport:phone?{width:390,height:844}:{width:1360,height:900},reducedMotion:'reduce'});
  await ctx.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.origin===new URL(base).origin)return r.continue();
   external.add(u.href);return r.abort()
  });
  const page=await ctx.newPage();let route='';
  page.on('pageerror',e=>errors.push({route,error:e.message,stack:e.stack?.slice(0,290)}));
  page.on('dialog',async dialog=>{await dialog.dismiss()});
  await page.goto(base+'#home');
  if(offline){
    await page.evaluate(()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>true));
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated');
    if(disconnect)disconnect();
    await ctx.setOffline(true);
    const pageLoad=await page.reload();
    if(!pageLoad.fromServiceWorker()||pageLoad.status()!==200)throw Error('Missing offline document');
    console.log('Cold offline launch from service worker',id)
  }
  await page.evaluate(()=>{
   let outbound='';
   document.addEventListener('click',e=>{
    const link=e.target.closest('a[href]');
    if(link&&!link.getAttribute('href').startsWith('#')){e.preventDefault();outbound=link.href}
   },true);
   const q=s=>document.querySelector(s);
   const roots=()=>[q('main')];
   const controls=()=>roots().flatMap(root=>Array.from(root.querySelectorAll('button,a[href],[role=button],summary,select,input[type=checkbox],input[type=radio],input[type=submit]'))).filter(x=>!x.closest('template,[hidden]'));
   const key=e=>[e.tagName,e.id||'',e.getAttribute('href')||'',Object.entries(e.dataset),e.getAttribute('aria-label')||'',e.textContent.trim().replace(/\s+/g,' ').slice(0,95)];
   const click=x=>{if(x.click)x.click();else x.dispatchEvent(new MouseEvent('click',{view:window,bubbles:true,cancelable:true}))};
   const openAncestors=e=>{for(let host=e.parentElement;host;host=host.parentElement)if(host.tagName==='DETAILS'&&(!e.matches('summary')||host!==e.parentElement))host.open=true};
   const clickErrors=[];
   window.addEventListener('error',e=>clickErrors.push(e.message));
   window.demoCheck=async seed=>{
    const [route,variant='']=seed.split('|');
    const rows=[],routes=new Set();
    const reset=()=>{
      if(q('#detail')?.open)q('#detail').close();
      if(route==='#home'||route==='#demo')demoDashboardFilters.delete(route);
      conversations.length=0;
      if(variant.startsWith('case')){
        const i=Number(variant.slice(4));addQuestion(cases[i][1],i);
      }
      if(variant.startsWith('dept')||variant.startsWith('source'))demoDashboardFilters.set(route,[Number(variant.at(-1)),0,3]);
      history.replaceState(null,'',route);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      if(variant.startsWith('prompt'))click(document.querySelectorAll('main .pills [data-question]')[Number(variant.slice(6))]);
      if(route==='#home'||route==='#demo'){
       const matrix=variant==='matrix'||variant.startsWith('dept');
       q('[data-widget="demo-trend"] [data-chart="'+(matrix?'matrix':'area')+'"]')?.click();
       q('[data-widget="demo-mix"] [data-chart="'+(matrix?'tiles':variant==='bars'?'bars':'ring')+'"]')?.click();
      }
      for(const d of document.querySelectorAll('main details'))d.open=true;
    };
    reset();
    const initial=controls().map(key),count=initial.length;
    const title=q('main h1')?.textContent;
    if(!title||/unavailable|could not find/i.test(title))throw Error('Bad route '+route+' '+title);
    for(let i=0;i<count;i++){
      reset();outbound='';clickErrors.length=0;
      const list=controls();let x=list[i];
      const [tag,id,href,attrs,label,t]=initial[i];
      const row={route:seed,slot:i,id,tag,attrs,label:label||t};
      const result=(state,detail)=>rows.push({...row,state,detail});
      try{
       if(!x||JSON.stringify(key(x))!==JSON.stringify(initial[i])){
        x=list.find(v=>JSON.stringify(key(v))===JSON.stringify(initial[i]));
        if(!x){result('review','Rebuilt page changed');continue}
       }
       openAncestors(x);
       if(x.matches(':disabled,[aria-disabled=true]')){
         if(x.hasAttribute('data-prev')){
           const box=x.closest('[data-lens]');
           const target=box?.querySelector('[data-shift]:not([disabled])');
           if(target){
            const start=box.querySelector('[data-center]')?.value;
            click(target);
            const back=box.querySelector('[data-prev]');
            if(back&&!back.disabled&&box.querySelector('[data-center]')?.value!==start){
             click(back);row.clicked=true;
             result(box.querySelector('[data-center]')?.value===start?'passed':'error','Atlas back to '+start);continue
            }
           }
         }
         result('inactive','disabled');continue
       }
       if(!x.getClientRects().length||getComputedStyle(x).visibility==='hidden'){result('inactive','hidden');continue}
       const pressed=x.matches('[aria-pressed=true],[aria-selected=true],[aria-current=page]'),to=x.dataset.to||href.replace(/^#/,'');
       const prevOpen=x.parentElement.open;
       const before=q('main').innerHTML;
       if(x.form&&x.type==='submit'&&x.form.querySelector('input[type=text],input:not([type])')){
        const input=x.form.querySelector('input[type=text],input:not([type])');input.value='Why is the controller release on hold?';
        input.dispatchEvent(new Event('input',{bubbles:true}));
       }
       row.clicked=true;
       if(tag==='SELECT'){
        click(x);
        const opt=[...x.options].find(v=>!v.disabled&&!v.selected);
        if(opt){x.value=opt.value;x.dispatchEvent(new Event('change',{bubbles:true}))}
       }else click(x);
       const dest=location.hash;
       if(clickErrors.length){result('error',clickErrors.join('; '));continue}
       if(outbound){result('linked',outbound);continue}
       if(to.startsWith('proof-')){
         const d=q('#detail');
         if(!d.open||!d.querySelector('blockquote')?.textContent){result('error','No evidence '+to);continue}
         const title=d.querySelector('h2')?.textContent;
         const more=d.querySelector('[data-to]');
         if(more){const z=more.dataset.to;click(more);routes.add(location.hash);
           rows.push({route:seed,slot:i,id:'open-related-source',clicked:true,state:location.hash==='#'+z?'passed':'error',detail:z})}
         reset();const same=controls().find(el=>JSON.stringify(key(el))===JSON.stringify(initial[i]));
         if(!same)throw Error('Evidence origin missing on return');
         click(same);const close=q('#detail .close');
         if(close)click(close);
         if(d.open){result('error','Evidence did not close');continue}
         result('passed','Evidence '+to+' · '+title);continue;
       }
       const expected=x.dataset.question||to==='clear'||to.startsWith('ask-')?'#ask':to?'#'+to:'';
       if(expected){
         if(dest!==expected){result('error','Expected '+expected+' got '+dest);continue}
         routes.add(dest);
         if(dest!==route){
          window.dispatchEvent(new HashChangeEvent('hashchange'));
          if(!q('main h1')?.textContent||/this folder or dependency is unavailable/i.test(q('main h1').textContent)){result('error','Missing '+dest);continue}
          if(!/^#(home|start|mine|connections|download|demo)/.test(dest)&&!q('#gnav [aria-current="page"]')){result('error','No active selection on '+dest);continue}
         }
         if((to.startsWith('ask-')||x.dataset.question)&&!q('main .turn')){result('error','No answer');continue}
         result('passed',expected);continue
       }
       if(dest!==route){routes.add(dest);result('passed',dest);continue}
       if(tag==='SUMMARY'&&x.parentElement.open!==prevOpen){result('passed','Disclosure toggled');continue}
       if(x.dataset.snapshot!=null){
        const panel=q('.ga-snapshot');
        const month=Number(x.dataset.snapshot);
        if(panel.hidden||!panel.textContent.includes(dates[month])||!panel.querySelector('[data-proof-month="'+month+'"]')){result('error','Snapshot failed');continue}
        const proofs=[...panel.querySelectorAll('[data-proof-month]')];
        for(const proof of proofs){
         click(proof);
         const d=q('#detail');
         const correct=d.open&&d.querySelector('mark')?.textContent.startsWith(dates[month]);
         rows.push({route:seed,slot:i,id:'month-evidence',clicked:true,state:correct?'passed':'error',detail:proof.dataset.to+' '+month});
         click(d.querySelector('.close'));
        }
        click(panel.querySelector('[data-snapshot-close]'));
        result(panel.hidden?'passed':'error','Snapshot '+month+' and close');continue
       }
       if(x.dataset.gaDept!=null){
         result(q('[data-ga-scope]')?.dataset.gaScope===x.dataset.gaDept?'passed':'error','Department '+x.dataset.gaDept);continue
       }
       if(x.dataset.chart!=null){
         result(x.getAttribute('aria-pressed')==='true'?'passed':'error','Chart '+x.dataset.chart);continue
       }
       if(x.hasAttribute('data-atlas-jump')){
        const dest=({in:'.rel-in',out:'.rel-out',far:'.rel-ring'})[x.dataset.atlasJump];
        result(document.activeElement.matches(dest)?'passed':'error','Atlas focus '+dest);continue
       }
       if(pressed||q('main').innerHTML!==before||q('dialog[open]')||x===document.activeElement||x.matches(':checked')){
        result('passed',pressed?'Current selection':'Local change');continue
       }
       result('review','No synchronous change');
      }catch(e){result('error',e.message)}
    }
    return {rows,routes:[...routes],title,count}
   };
  });
  while(queue.length){
   route=queue.shift();
   try{
    const r=await page.evaluate(hash=>window.demoCheck(hash),route);
    records.push(...r.rows);coverage.push([route,r.title,r.count]);r.routes.forEach(add);
    if(coverage.length%10===0){console.log('Audited',coverage.length,records.length,'targets',queue.length,'queued');save()}
   }catch(e){errors.push({route,error:e.message?.slice(0,220)})}
  }
  await ctx.close();
 }
 try{await Promise.all([0,1,2].map(work))}finally{save();await browser.close()}
 console.log('Demo summary',summary(), 'errors',errors.length,'routes',coverage.length);
 console.log('Routes',coverage.map(x=>x[0]).join(','));
 console.log('Review',JSON.stringify(records.filter(r=>['error','review','blocked'].includes(r.state)).slice(0,16)));
 console.log('Exceptions',JSON.stringify(errors.slice(0,5)));
 if(errors.length||records.some(r=>r.state==='error'))process.exitCode=1
}
main().catch(e=>{console.error(e);process.exitCode=1});
