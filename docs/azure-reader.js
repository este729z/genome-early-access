'use strict';
// Never return a provider error, submitted URL or query in a user-facing error.
function azureRequest(raw,prefix,now=Date.now()){
 const reject=()=>{throw Error('access')};
 if(typeof raw!=='string'||raw.length>4096||typeof prefix!=='string'||prefix.length>256||
    /[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(prefix))reject();
 const m=/^https:\/\/([a-z0-9]{3,24}\.blob\.core\.windows\.net)\/([a-z0-9][a-z0-9-]{1,61}[a-z0-9])\?([A-Za-z0-9&=_.:%~-]+)$/.exec(raw);
 if(!m||m[0]!==raw||m[2].includes('--'))reject();
 const params=new Map();
 for(const field of m[3].split('&')){
  const [k,...parts]=field.split('=');
  if(!['sv','spr','st','se','sr','sp','sig','sip'].includes(k)||params.has(k))reject();
  let value;
  try{value=decodeURIComponent(parts.join('='))}catch{reject()}
  if(!value||/[^A-Za-z0-9+/=.:-]/.test(value))reject();
  params.set(k,value);
 }
 const get=k=>params.get(k)||'';
 if(get('sr')!=='c'||get('sp')!=='l'||get('spr')!=='https'||!/^\d{4}-\d\d-\d\d$/.test(get('sv'))||
    !/^[A-Za-z0-9+/]{43}=$/.test(get('sig')))reject();
 const utc=s=>{
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(s)||!Number.isFinite(Date.parse(s))||
    new Date(s).toISOString().replace('.000Z','Z')!==s)reject();
  return Date.parse(s);
 };
 const expires=utc(get('se'));
 if(expires<=now||expires-now>3600000||get('st')&&utc(get('st'))>now)reject();
 const endpoint='https://'+m[1],container=m[2];
 return {endpoint,container,prefix,expires,url(marker){
  return raw+'&restype=container&comp=list&maxresults=500'+(prefix?'&prefix='+encodeURIComponent(prefix):'')+
   (marker?'&marker='+encodeURIComponent(marker):'');
 }};
}

function azurePage(xml,request,marker){
 const fail=()=>{throw Error('response')};
 if(/<!|<\?(?!xml\s)/i.test(xml))fail();
 const root=new DOMParser().parseFromString(xml,'application/xml').documentElement;
 if(!root||root.tagName!=='EnumerationResults'||root.getAttribute('ContainerName')!==request.container||
    root.getAttribute('ServiceEndpoint')!==request.endpoint+'/'||root.querySelector('parsererror,BlobPrefix,Delimiter'))fail();
 function one(parent,name,optional=false){
  const all=Array.from(parent.children).filter(e=>e.tagName===name);
  if(!all.length&&optional)return null;
  if(all.length!==1)fail();
  return all[0];
 }
 function scalar(node){
  if(!node)return '';
  if(node.children.length||node.hasAttribute('Encoded'))fail();
  return node.textContent;
 }
 if(scalar(one(root,'Prefix',true))!==request.prefix||scalar(one(root,'Marker',true))!==marker)fail();
 const rows=Array.from(one(root,'Blobs').children,blob=>{
  if(blob.tagName!=='Blob')fail();
  const name=scalar(one(blob,'Name')),contentLength=scalar(one(one(blob,'Properties'),'Content-Length'));
  if(!name.startsWith(request.prefix)||!name.trim()||name.length>1024||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(name)||
    !/^(0|[1-9]\d{0,19})$/.test(contentLength))fail();
  return {name,properties:{contentLength}};
 });
 return {rows,next:scalar(one(root,'NextMarker'))};
}

async function readAzure(request,signal,progress,send=fetch,parse=azurePage,clock=Date.now){
 const records=[],seen=new Set(),tokens=new Set();
 let marker='',left=4194304,total=0n;
 const check=()=>{if(signal.aborted||clock()>=request.expires)throw Error('expired')};
 do{
  check();
  if(tokens.size>=12||tokens.has(marker)||marker.length>4096)throw Error('limit');
  tokens.add(marker);
  const response=await send(request.url(marker),{signal,method:'GET',mode:'cors',credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer'});
  if(response.status!==200||!response.body)throw Error('connection');
  const reader=response.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
  let xml='';
  try{
   for(;;){
    check();
    const part=await reader.read();
    if(part.done)break;
    left-=part.value.byteLength;
    if(left<0)throw Error('limit');
    xml+=decoder.decode(part.value,{stream:true});
   }
   xml+=decoder.decode();
  }finally{await reader.cancel().catch(()=>{})}
  check();
  const {rows,next}=parse(xml,request,marker);
  for(const row of rows){
   if(seen.has(row.name))throw Error('duplicate');
   if(records.length>=1500)throw Error('limit');
   seen.add(row.name);records.push(row);total+=BigInt(row.properties.contentLength);
  }
  marker=next;
  progress(records.length);
 }while(marker);
 check();
 const json=JSON.stringify(records);
 if(new TextEncoder().encode(json).length>131072)throw Error('limit');
 return {records,total,json};
}
if(typeof module!=='undefined')module.exports={azureRequest,azurePage,readAzure};

