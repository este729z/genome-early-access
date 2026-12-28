'use strict';
// The service verifies the signature. Restrict the destination and scope
// before displaying it for confirmation. Never forward the link to the app.
function gcsRequest(raw,now=Date.now()){
 const reject=()=>{throw Error('access')};
 const match=typeof raw==='string'&&raw.length<=8192&&/^https:\/\/storage\.googleapis\.com\/([a-z0-9][a-z0-9._-]{1,61}[a-z0-9])\/?\?([A-Za-z0-9&=_.%~-]+)$/.exec(raw);
 if(!match||match[0]!==raw||match[1].includes('..'))reject();
 const fields=new Map();
 for(const pair of match[2].split('&')){
  const parts=pair.split('='),key=parts[0];
  if(parts.length!==2||fields.has(key)||!['prefix','max-keys','X-Goog-Algorithm','X-Goog-Credential','X-Goog-Date','X-Goog-Expires','X-Goog-SignedHeaders','X-Goog-Signature'].includes(key))reject();
  try{fields.set(key,decodeURIComponent(parts[1]))}catch{reject()}
 }
 const g=k=>fields.get(k)||'',date=g('X-Goog-Date'),ttl=g('X-Goog-Expires'),prefix=g('prefix');
 if(g('X-Goog-Algorithm')!=='GOOG4-RSA-SHA256'||g('X-Goog-SignedHeaders')!=='host'||
    !/^(?:[a-fA-F0-9]{2}){256,512}$/.test(g('X-Goog-Signature'))||!/^\d{8}T\d{6}Z$/.test(date)||
    !/^[1-9]\d{0,3}$/.test(ttl)||+ttl>3600||fields.has('max-keys')&&!/^(?:[1-9]\d{0,2}|1000)$/.test(g('max-keys'))||
    /[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(prefix)||new TextEncoder().encode(prefix).length>1024)reject();
 const parts=g('X-Goog-Credential').split('/');
 if(!/^[a-z0-9._-]+@[a-z0-9.-]+\.gserviceaccount\.com$/i.test(parts[0])||
    parts.slice(1).join('/')!==date.slice(0,8)+'/auto/storage/goog4_request')reject();
 const iso=date.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/,'$1-$2-$3T$4:$5:$6Z');
 const start=Date.parse(iso),expires=start+Number(ttl)*1000;
 if(!Number.isFinite(start)||new Date(start).toISOString()!==iso.slice(0,-1)+'.000Z'||start>now||expires<=now)reject();
 return {bucket:match[1],prefix,expires,limit:Number(g('max-keys')||1000),url:()=>raw};
}
function gcsResult(root,request){
 const fail=()=>{throw Error('response')};
 const ns=root?.namespaceURI;
 if(!['http://doc.s3.amazonaws.com/2006-03-01','http://doc.s3.amazonaws.com/2006-03-01/','http://s3.amazonaws.com/doc/2006-03-01/','http://storage.googleapis.com/doc/2010-03-01/'].includes(ns))fail();
 if(!root||root.localName!=='ListBucketResult'||root.namespaceURI!==ns)fail();
 const children=(p,key)=>Array.from(p.children).filter(x=>x.localName===key);
 function value(p,key,optional=false){
  const all=children(p,key);
  if(!all.length&&optional)return '';
  if(all.length!==1||all[0].namespaceURI!==ns||all[0].children.length)fail();
  return all[0].textContent;
 }
 const decode=v=>v;
 if(value(root,'Name')!==request.bucket||value(root,'EncodingType',true)!==''||
    decode(value(root,'Prefix',true))!==request.prefix)fail();
 if(value(root,'IsTruncated')!=='false'||value(root,'Marker',true)!==''||['NextMarker','Delimiter','StartAfter','ContinuationToken','NextContinuationToken','CommonPrefixes'].some(k=>children(root,k).length))throw Error('partial');
 const items=children(root,'Contents'),seen=new Set();
 if((children(root,'KeyCount').length&&value(root,'KeyCount')!==String(items.length))||items.length>request.limit)fail();
 let total=0n;
 const records=items.map(item=>{
  if(item.namespaceURI!==ns)fail();
  const Key=decode(value(item,'Key')),Size=value(item,'Size');
  if(!Key.trim()||!Key.startsWith(request.prefix)||seen.has(Key)||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(Key)||
    encodeURIComponent(Key).replace(/%../g,'x').length>1024||!/^(0|[1-9]\d{0,19})$/.test(Size))fail();
  seen.add(Key);total+=BigInt(Size);return {Key,Size};
 });
 return {records,total,json:gcsJSON(request.bucket,request.prefix,records)};
}


function gcsJSON(bucket,prefix,records){
 const json=JSON.stringify({prefix,items:records.map(({Key:name,Size:size})=>({bucket,name,size}))});
 if(new TextEncoder().encode(json).length>131072)throw Error('limit');
 return json;
}
async function readGCS(request,signal,send=fetch,clock=Date.now){
 const check=()=>{if(signal.aborted||clock()>=request.expires)throw Error('expired')};
 check();
 const response=await send(request.url(),{signal,method:'GET',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',mode:'cors',redirect:'error'});
 if(response.status!==200||!response.body)throw Error('connection');
 const reader=response.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
 let xml='',left=4194304;
 try{
  for(;;){
   check();const chunk=await reader.read();if(chunk.done)break;
   left-=chunk.value.byteLength;if(left<0)throw Error('limit');
   xml+=decoder.decode(chunk.value,{stream:true});
  }
  xml+=decoder.decode();
 }finally{await reader.cancel().catch(()=>{})}
 check();
 if(/<!|<\?(?!xml\s)/i.test(xml))throw Error('response');
 return gcsResult(new DOMParser().parseFromString(xml,'application/xml').documentElement,request);
}
if(typeof module!=='undefined')module.exports={gcsRequest,gcsResult,readGCS};
