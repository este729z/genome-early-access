function listingExplorer(rows, doc = document) {
  const data = Array.from(rows || [], ([k, b]) => [String(k), BigInt(b)]);
  const PAGE = 50;
  let P = '', q = '', sort = 'size', lim = PAGE;
  const el = (t, c, x) => { const e = doc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const btn = (x, c, f, l) => { const b = el('button', c, x); b.type = 'button'; b.addEventListener('click', f); if (l) b.setAttribute('aria-label', l); return b; };
  const fmt = n => { const u = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB']; let i = 0, v = n; while (v >= 1024n && i < 6) { v /= 1024n; i++; } return `${(Number(n) / 1024 ** i).toFixed(i ? 1 : 0)} ${u[i]}`; };
  const norm = s => s.normalize('NFC').toLocaleLowerCase();
  const root = el('section', 'lx-root'); root.setAttribute('aria-label', 'Object listing explorer');
  const h = el('h2', 'lx-title', 'Object listing'); h.tabIndex = -1;
  const nav = el('nav', 'lx-crumbs'); nav.setAttribute('aria-label', 'Prefix breadcrumb');
  const bar = el('div', 'lx-toolbar');
  const up = btn('Up', 'lx-up', () => go(P.slice(0, -1).slice(0, P.slice(0, -1).lastIndexOf('/') + 1)));
  const lab = el('label', 'lx-search-label', 'Search in prefix ');
  const inp = el('input', 'lx-search'); inp.type = 'search'; inp.autocomplete = 'off'; lab.append(inp);
  inp.addEventListener('input', () => { q = inp.value; lim = PAGE; render(); });
  const sb = btn('', 'lx-sort', () => { sort = sort === 'size' ? 'name' : 'size'; render(); sb.focus(); });
  bar.append(up, lab, sb);
  const status = el('p', 'lx-summary'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  const table = el('table', 'lx-table'), cap = el('caption', 'lx-caption'), tb = el('tbody', 'lx-body'), hr = el('tr');
  ['Name', 'Type', 'Objects', 'Size'].forEach(t => { const th = el('th', 'lx-th', t); th.scope = 'col'; hr.append(th); });
  const th = el('thead'); th.append(hr); table.append(cap, th, tb);
  const more = btn('Show more', 'lx-more', () => { lim += PAGE; render(); !more.hidden ? more.focus() : h.focus(); });
  root.append(h, nav, bar, status, table, more);
  function go(p) { P = p; q = ''; inp.value = ''; lim = PAGE; render(); h.focus(); }
  function render() {
    const kids = new Map(), items = [];
    let tn = 0, tb2 = 0n;
    const nq = norm(q.trim());
    for (const [k, b] of data) {
      if (!k.startsWith(P)) continue;
      tn++; tb2 += b;
      const rest = k.slice(P.length);
      if (nq) { if (norm(rest).includes(nq)) items.push({ kind: k.endsWith('/') ? 'Object (key ends with /)' : 'Object', key: k, name: rest || k, n: 1, b }); continue; }
      const i = rest.indexOf('/');
      if (rest === '') items.push({ kind: 'Object (key ends with /)', key: k, name: k, n: 1, b });
      else if (i < 0) items.push({ kind: 'Object', key: k, name: rest, n: 1, b });
      else { const c = P + rest.slice(0, i + 1), g = kids.get(c) || { n: 0, b: 0n }; g.n++; g.b += b; kids.set(c, g); }
    }
    for (const [c, g] of kids) items.push({ kind: 'Prefix', key: c, name: c.slice(P.length), n: g.n, b: g.b });
    items.sort((a, z) => sort === 'size' && a.b !== z.b ? (z.b > a.b ? 1 : -1) : a.name < z.name ? -1 : a.name > z.name ? 1 : 0);
    nav.replaceChildren();
    const crumb = (p, t) => { const b = btn(t, 'lx-crumb', () => go(p)); if (p === P) b.setAttribute('aria-current', 'page'); b.title = p || 'root'; nav.append(b); };
    crumb('', 'Root');
    for (let i = 0; i < P.length;) { const j = P.indexOf('/', i); crumb(P.slice(0, j + 1), P.slice(i, j + 1)); i = j + 1; }
    up.disabled = !P;
    sb.textContent = sort === 'size' ? 'Sort: largest first' : 'Sort: name';
    cap.textContent = `Contents of ${P || 'root'}`;
    tb.replaceChildren();
    const shown = items.slice(0, lim);
    for (const it of shown) {
      const tr = el('tr', `lx-row lx-${it.kind === 'Prefix' ? 'prefix' : 'object'}`), td = el('td', 'lx-name');
      if (it.kind === 'Prefix') td.append(btn(it.name, 'lx-open', () => go(it.key), `Open prefix ${it.key}`));
      else td.append(el('span', 'lx-key', it.name));
      td.title = it.key;
      const bt = el('td', 'lx-bytes', fmt(it.b)); bt.title = `${it.b.toLocaleString()} bytes`;
      tr.append(td, el('td', 'lx-type', it.kind), el('td', 'lx-count', it.n.toLocaleString()), bt);
      tb.append(tr);
    }
    if (!items.length) { const tr = el('tr', 'lx-empty'), td = el('td', 'lx-empty-cell', nq ? `No keys under ${P || 'root'} match “${q.trim()}”.` : 'This prefix is empty.'); td.colSpan = 4; tr.append(td); tb.append(tr); }
    more.hidden = items.length <= lim;
    more.textContent = `Show more (${Math.min(PAGE, items.length - lim)} of ${items.length - lim} remaining)`;
    const matching = items.reduce((sum, item) => sum + item.b, 0n);
    const np = items.filter(i => i.kind === 'Prefix').length;
    status.textContent = `${P || 'Root'}: ${tn.toLocaleString()} objects, ${fmt(tb2)} (${tb2.toLocaleString()} bytes). ${nq ? `${items.length} matches (${matching.toLocaleString()} bytes)` : `${np} prefixes, ${items.length - np} direct objects`}. Showing ${shown.length} of ${items.length}.`;
  }
  render();
  return root;
}

function listingOverlap(rows, doc = document) {
  const by = new Map();
  for (const [k, b] of rows || []) {
    if (typeof k !== 'string' || !k || k.endsWith('/') || typeof b !== 'bigint') continue;
    const i = k.lastIndexOf('/'), name = k.slice(i + 1), pre = k.slice(0, i + 1);
    (by.get(name) || by.set(name, []).get(name)).push({ k, pre, b });
  }
  const cmp = (a, c) => (a > c) - (a < c);
  const groups = [];
  for (const [name, items] of by) {
    const prefixes = new Set(items.map(x => x.pre)).size;
    if (prefixes < 2) continue;
    const sizes = new Map();
    for (const x of items) (sizes.get(x.b) || sizes.set(x.b, []).get(x.b)).push(x);
    let top = -1n, max = 0n;
    for (const [b, xs] of sizes) if (b > top && new Set(xs.map(x => x.pre)).size > 1) top = b;
    for (const x of items) if (x.b > max) max = x.b;
    items.sort((a, c) => cmp(c.b, a.b) || cmp(a.k, c.k));
    groups.push({ name, items, prefixes, match: top >= 0n, rank: top >= 0n ? top : max, sizes: sizes.size });
  }
  if (!groups.length) return doc.createDocumentFragment();
  groups.sort((a, c) => (c.match - a.match) || cmp(c.rank, a.rank) || cmp(a.name, c.name));
  const nm = groups.filter(g => g.match).length, STEP = 20;
  const el = (t, txt, cls) => { const e = doc.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const sec = el('section', null, 'lo-overlap'), h = el('h2', 'Recurring object names across prefixes', 'lo-title');
  h.id = 'lo-heading';
  sec.setAttribute('aria-labelledby', h.id);
  sec.append(h,
    el('p', `Recurring names · ${groups.length}  /  With matching sizes · ${nm}  /  All sizes different · ${groups.length-nm}`, 'lo-summary'),
    el('p', 'Compare contents or checksums before acting. Matching sizes alone cannot establish duplication or savings.', 'lo-note'));
  let onlyMatch = nm > 0, shown = STEP;
  const toggle = el('button', null, 'lo-toggle'), status = el('p', null, 'lo-status'), list = el('ul', null, 'lo-list'), more = el('button', null, 'lo-more');
  toggle.type = more.type = 'button';
  toggle.hidden = nm === 0 || nm === groups.length;
  status.setAttribute('aria-live', 'polite');
  const render = () => {
    const view = onlyMatch ? groups.filter(g => g.match) : groups, n = Math.min(shown, view.length);
    toggle.textContent = onlyMatch ? 'Show all recurring names' : 'Show matching sizes only';
    status.textContent = `Showing ${n} of ${view.length} ${onlyMatch ? 'matching-size candidates' : 'recurring names'}.`;
    if (shown === STEP) list.replaceChildren();
    list.append(...view.slice(shown - STEP, n).map(g => {
      const li = el('li', null, 'lo-group'), d = el('details', null, 'lo-details');
      d.append(el('summary', `${g.name} — ${g.items.length} keys in ${g.prefixes} prefixes · ${g.match ? `matching size ${g.rank.toLocaleString()} bytes` : `${g.sizes} different sizes`}`, 'lo-sum'));
      const ul = el('ul', null, 'lo-keys');
      for (const x of g.items) {
        const k = el('li', null, 'lo-key');
        k.append(el('code', x.k, 'lo-path'), doc.createTextNode(` — ${x.b.toLocaleString()} bytes`));
        ul.append(k);
      }
      d.append(ul); li.append(d); return li;
    }));
    more.hidden = n >= view.length;
    more.textContent = `Show ${Math.min(STEP, view.length - n)} more`;
  };
  toggle.addEventListener('click', () => { onlyMatch = !onlyMatch; shown = STEP; render(); });
  more.addEventListener('click', () => { shown += STEP; render(); });
  sec.append(toggle, status, list, more);
  render();
  return sec;
}

function listingSummary(records,total,doc){const d=doc||document,f=d.createDocumentFragment(),e=(t,c,x)=>{const n=d.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n},B=v=>/^\d+$/.test(String(v))?BigInt(v):0n,F=b=>b.toString().replace(/\B(?=(\d{3})+(?!\d))/g,','),R=Array.isArray(records)?records:[],s=e('section','az');s.setAttribute('aria-label','Object storage concentration');f.append(s);s.append(e('h2','az-h','Storage concentration by prefix'));if(!R.length){s.append(e('p','az-m','No objects listed.'));return f}const m=new Map;let S=0n;const L=R.map(r=>{const n=String(r&&r.name||''),b=B(r&&r.properties&&r.properties.contentLength),i=n.indexOf('/'),k=i<0?'':n.slice(0,i+1);m.set(k,(m.get(k)||0n)+b);S+=b;return[n,b]});const T=typeof total=='bigint'&&total>0n?total:S,P=b=>T>0n?Number(b*1000n/T)/10:0,C=(a,b)=>a[1]<b[1]?1:a[1]>b[1]?-1:0;s.append(e('p','az-m',R.length+(R.length===1?' object, ':' objects, ')+F(T)+' bytes total'));if(!T){s.append(e('p','az-m','All listed objects report 0 bytes; no concentration to chart.'))}else{const ps=[...m].sort(C),u=e('ul','az-c'),w=(l,b,c)=>{const li=e('li','az-r'+c),p=P(b),g=e('span','az-b'),h=e('span','az-f');li.append(e('span','az-l',l));g.setAttribute('aria-hidden','true');h.style.width=p+'%';g.append(h);li.append(g,e('span','az-v',F(b)+' B ('+(p===0&&b>0n?'<0.1':p)+'%)'));u.append(li)};u.setAttribute('aria-label','Top 5 prefixes by bytes');ps.slice(0,5).forEach(([k,b])=>w(k||'(top level)',b,k?'':' az-root'));if(ps.length>5)w('Other '+(ps.length-5)+' prefixes',ps.slice(5).reduce((a,p)=>a+p[1],0n),' az-o');s.append(u);const[k0,b0]=ps[0];s.append(e('p','az-k',''+(k0?'Prefix "'+k0+'" holds':'Top-level objects hold')+' '+P(b0)+'% of listed bytes ('+F(b0)+' B). Review ownership, access and retention for this area.'));}const z=e('details','az-d'),y=e('ol');z.append(e('summary',0,'Largest objects'));L.sort(C).slice(0,5).forEach(([n,b])=>y.append(e('li',0,n+' — '+F(b)+' B')));z.append(y);s.append(z);f.append(listingExplorer(L,d),listingOverlap(L,d));return f}

// Standalone page. Do not import the personal workspace, or pass it a SAS.
if(typeof document!=='undefined')(()=>{
 const gcs=document.body.dataset.reader==='gcs',s3=document.body.dataset.reader==='s3',bucket=gcs||s3;
 const provider=gcs?'gcs':s3?'s3':'azure';
 if((gcs?typeof gcsRequest:s3?typeof s3Request:typeof azureRequest)!=='function'){document.body.textContent='Reader unavailable. Reconnect and reload this page.';document.body.hidden=false;return}
 if(window.top!==window.self||window.opener||location.protocol!=='https:'||location.search||location.hash){
  document.body.textContent='Open the storage reader directly in its own HTTPS tab without URL parameters.';
  document.body.hidden=false;return
 }
 const el=id=>document.getElementById(id);
 const status=msg=>{el('status').textContent=msg};
 let channel=null,scope=null,replyTimer;
 const site=new URL('./',location.href);
 function disconnect(){
  clearTimeout(replyTimer);replyTimer=null;
  channel?.close();channel=null;el('send').hidden=true;
 }
 window.addEventListener('pagehide',disconnect);
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin||e.data!=='genome-'+provider+'-review-v1'||!e.source||e.ports.length!==1||channel)return;
  try{
   const page=new URL(e.source.location.href);
   if(e.source===window||page.origin!==site.origin||page.hash!=='#connections-'+provider||![site.pathname,site.pathname+'index.html'].includes(page.pathname))return;
  }catch{return}
  channel=e.ports[0];
  if(listing)el('send').hidden=false;
  channel.onmessage=event=>{
   if(event.data!=='reviewed')return;
   disconnect();if(listing)status('Listing sent. Return to the original GENOME tab and choose Analyze listing.');
  };
 });
 el('send').onclick=()=>{
  if(!listing||!scope||!channel||replyTimer)return;
  el('send').hidden=true;
  channel.postMessage({...scope,json:listing});
  replyTimer=setTimeout(()=>{
   disconnect();if(listing)status('No confirmation received. Check your original tab or save the listing and open it in GENOME.');
  },4000);
 };
 let pending=null,operation=null,listing=null,expiry;
 function clear(){
  // A failed, empty or cancelled read hasn't shared anything. Keep the
  // original port available until a transfer begins or the reader closes.
  if(replyTimer)disconnect();
  scope=null;el("send").hidden=true;
  clearTimeout(expiry);
  operation?.abort();operation=null;pending=null;listing=null;
  for(const id of (bucket?['sas']:['prefix','sas'])){el(id).value='';el(id).disabled=false}
  el('review').hidden=false;
  for(const id of ['read','save','results'])el(id).hidden=true;
  el('results').replaceChildren();
  el('destination').textContent='Not reviewed yet';
  status('');
 }
 el('site').textContent=location.origin;
 window.addEventListener('pagehide',clear);
 el('cancel').onclick=()=>{clear();el('sas').focus()};
 el('review').onclick=()=>{
  try{pending=gcs?gcsRequest(el('sas').value):s3?s3Request(el('sas').value):azureRequest(el('sas').value,el('prefix').value)}
  catch{clear();status(gcs?'Use a Google V4 RSA signed bucket listing link valid now for up to one hour. Check the bucket root and prefix.':s3?'Use an unexpired, regional ListObjectsV2 URL signed for up to one hour. Grouping and page tokens are not supported.':'Check the HTTPS container address, list-only permission, start time and expiry within 60 minutes. Account keys and broader access are refused.');el('sas').focus();return}
  el('sas').value='';if(!bucket)el('prefix').disabled=true;el('sas').disabled=true;
  el('review').hidden=true;el('read').hidden=false;
  el('destination').textContent=bucket?(gcs?'Google Cloud Storage · '+pending.bucket:'AWS S3 · '+pending.bucket+' · '+pending.region)+' · '+(pending.prefix?'Prefix '+JSON.stringify(pending.prefix):'Full bucket listing'):pending.endpoint+'/'+pending.container+' · '+(pending.prefix?'Prefix '+JSON.stringify(pending.prefix):'Full container listing');
  status('Only this storage endpoint will receive the request. Confirm the destination and prefix above.');
  expiry=setTimeout(()=>{clear();status('Review expired. Enter a new URL to continue.')},Math.min(120000,pending.expires-Date.now()));
  el('read').focus();
 };
 el('read').onclick=async()=>{
  if(!pending||operation)return;
  clearTimeout(expiry);
  const task=operation=new AbortController();
  const timeout=setTimeout(()=>task.abort(),30000);
  el('read').hidden=true;
  status('Reading object names and sizes…');
  try{
   scope=bucket?{bucket:pending.bucket,prefix:pending.prefix}:{account:new URL(pending.endpoint).hostname.split('.')[0],container:pending.container,prefix:pending.prefix};
   const reading=gcs?readGCS(pending,task.signal):s3?readS3(pending,task.signal):readAzure(pending,task.signal,count=>{
    if(operation===task)status('Read '+count+' names. Checking for more…');
   });
   pending=null;
   const result=await reading;
   if(operation!==task)return;
   if(task.signal.aborted)throw Error('expired');
   if(!result.records.length){clear();status('No current objects returned. Check your prefix.');return}
   listing=result.json;
   const area=el('results');
   area.hidden=false;area.replaceChildren(listingSummary(bucket?result.records.map(r=>({name:r.Key,properties:{contentLength:r.Size}})):result.records,result.total,document));
   status(channel?'Inspect the listing below. Choose Review in GENOME to send names, sizes and scope to your original tab without the access URL.':'Save this JSON and select it in the corresponding Connections guide.');
   el('send').hidden=!channel;el('save').hidden=false;el(channel?'send':'save').focus();
  }catch(error){
   if(operation!==task)return;
   const timedOut=task.signal.aborted;
   clear();
   status(timedOut?'Listing timed out. Check connectivity or narrow the prefix. No partial totals were added.':error.message==='expired'?'Access expired. Request a fresh URL and try again.':error.message==='partial'?'This page is incomplete. Request a signed URL for a narrower prefix. No totals were added.':
    error.message==='limit'?'Listing exceeds the safe reading limit. Try a narrower prefix.':
    error.message==='duplicate'||error.message==='response'?'The listing was inconsistent. Refresh your access and try again.':
    'Unable to finish. Check expiry, CORS, network access and source permissions. No partial listing was saved.');
  }finally{clearTimeout(timeout);if(operation===task)operation=null}
 };
 el('save').onclick=()=>{
  if(!listing)return;
  const data=bucket?listing:JSON.stringify({genomeAzure:1,...scope,blobs:JSON.parse(listing)});
  if(new TextEncoder().encode(data).length>131072){status('Including the source details exceeds 128 KiB. Review in GENOME or choose a narrower prefix.');return}
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/json'}));
  link.href=url;link.download=provider+'-listing-'+Date.now()+'.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),5000);
 };
 clear();document.body.setAttribute('data-'+provider+'-reader-ready','');document.body.hidden=false;
})();