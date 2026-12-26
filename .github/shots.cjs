const {chromium}=require('playwright-core');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME});try{
 const p=await b.newPage({serviceWorkers:'block'});
 p.on('pageerror',e=>console.log('PAGE ERROR',e.message));
 for(const [width,height,v] of [[1360,850,''],[1360,820,'-atlas'],[390,844,''],[390,844,'-data'],[390,844,'-atlas'],[1280,810,'-ask'],[1280,810,'-project']]){
 await p.setViewportSize({width,height});await p.goto(process.argv[2]+'#sentinel'+v);
 await p.waitForSelector('#sentinelWorkspace #sentinelView > *',{timeout:5000});
 await p.waitForTimeout(150);let id='SN'+width+(v||'-home');
 console.log('SIZE',id,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('#sentinelWorkspace').scrollWidth,document.querySelector('#sentinelWorkspace').clientWidth]));
 for(const str of (await p.screenshot({type:'jpeg',quality:65})).toString('base64').match(/.{1,5400}/g))console.log(id+" "+str);
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
