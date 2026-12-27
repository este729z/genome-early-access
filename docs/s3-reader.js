'use strict';
// Accept only one complete, signed ListObjectsV2 request. AWS verifies the signature.
function s3Request(raw,now=Date.now()){
 const reject=()=>{throw Error('access')};
 const m=typeof raw==='string'&&raw.length<=8192&&/^https:\/\/([a-z0-9][a-z0-9-]{1,61}[a-z0-9])\.s3\.([a-z]{2}-[a-z]+-\d)\.amazonaws\.com\/\?([A-Za-z0-9&=_.%~-]+)$/.exec(raw);
 if(!m||m[0]!==raw||/^(?:xn--|sthree-|amzn-s3-demo-)|(?:-s3alias|--ol-s3|--x-s3|--table-s3)$/.test(m[1]))reject();
 const fields=new Map();
 for(const pair of m[3].split('&')){
  const parts=pair.split('='),k=parts[0];
  if(parts.length!==2||fields.has(k)||!['list-type','prefix','max-keys','encoding-type','X-Amz-Algorithm','X-Amz-Credential','X-Amz-Date','X-Amz-Expires','X-Amz-SignedHeaders','X-Amz-Signature','X-Amz-Security-Token','X-Amz-Content-Sha256','x-id'].includes(k))reject();
  try{fields.set(k,decodeURIComponent(parts[1]))}catch{reject()}
 }
 const g=k=>fields.get(k)||'',date=g('X-Amz-Date'),ttl=g('X-Amz-Expires'),prefix=g('prefix');
 if(g('list-type')!=='2'||g('X-Amz-Algorithm')!=='AWS4-HMAC-SHA256'||g('X-Amz-SignedHeaders')!=='host'||
    !/^[a-f0-9]{64}$/.test(g('X-Amz-Signature'))||!/^\d{8}T\d{6}Z$/.test(date)||!/^[1-9]\d{0,3}$/.test(ttl)||+ttl>3600||
    /[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(prefix)||encodeURIComponent(prefix).replace(/%../g,'x').length>1024)reject();
 const parts=g('X-Amz-Credential').split('/');
 if(!/^[A-Z0-9]{16,128}$/.test(parts[0])||parts.slice(1).join('/')!==date.slice(0,8)+'/'+m[2]+'/s3/aws4_request')reject();
 if(fields.has('encoding-type')&&g('encoding-type')!=='url'||fields.has('max-keys')&&!/^(?:[1-9]\d{0,2}|1000)$/.test(g('max-keys'))||
    fields.has('X-Amz-Content-Sha256')&&g('X-Amz-Content-Sha256')!=='UNSIGNED-PAYLOAD'||fields.has('x-id')&&g('x-id')!=='ListObjectsV2'||
    fields.has('X-Amz-Security-Token')&&!/^[\w+/=-]+$/.test(g('X-Amz-Security-Token')))reject();
 const iso=date.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/,'$1-$2-$3T$4:$5:$6Z');
 const start=Date.parse(iso),expires=start+Number(ttl)*1000;
 if(!Number.isFinite(start)||new Date(start).toISOString()!==iso.slice(0,-1)+'.000Z'||start>now||expires<=now)reject();
 return {bucket:m[1],region:m[2],prefix,encoded:g('encoding-type')==='url',expires,limit:Number(g('max-keys')||1000),url:()=>raw};
}

function s3Result(root,request){
 const fail=()=>{throw Error('response')};
 const ns='http://s3.amazonaws.com/doc/2006-03-01/';
 if(!root||root.localName!=='ListBucketResult'||root.namespaceURI!==ns)fail();
 const children=(p,key)=>Array.from(p.children).filter(x=>x.localName===key);
 function value(p,key,optional=false){
  const all=children(p,key);
  if(!all.length&&optional)return '';
  if(all.length!==1||all[0].namespaceURI!==ns||all[0].children.length)fail();
  return all[0].textContent;
 }
 const decode=v=>{try{return request.encoded?decodeURIComponent(v):v}catch{fail()}};
 if(value(root,'Name')!==request.bucket||value(root,'EncodingType',true)!==(request.encoded?'url':'')||
    decode(value(root,'Prefix',true))!==request.prefix)fail();
 if(value(root,'IsTruncated')!=='false'||['Delimiter','StartAfter','ContinuationToken','NextContinuationToken','CommonPrefixes'].some(k=>children(root,k).length))throw Error('partial');
 const items=children(root,'Contents'),seen=new Set();
 if(value(root,'KeyCount')!==String(items.length)||items.length>request.limit)fail();
 let total=0n;
 const records=items.map(item=>{
  if(item.namespaceURI!==ns)fail();
  const Key=decode(value(item,'Key')),Size=value(item,'Size');
  if(!Key.trim()||!Key.startsWith(request.prefix)||seen.has(Key)||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(Key)||
    encodeURIComponent(Key).replace(/%../g,'x').length>1024||!/^(0|[1-9]\d{0,19})$/.test(Size))fail();
  seen.add(Key);total+=BigInt(Size);return {Key,Size};
 });
 return {records,total,json:s3JSON(request.bucket,request.prefix,records)};
}

function s3JSON(Name,Prefix,Contents){
 const json=JSON.stringify({Name,Prefix,IsTruncated:false,KeyCount:Contents.length,Contents});
 if(json.length>131072||encodeURIComponent(json).replace(/%../g,'x').length>131072)throw Error('limit');
 return json;
}
async function readS3(request,signal,send=fetch,clock=Date.now){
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
 return s3Result(new DOMParser().parseFromString(xml,'application/xml').documentElement,request);
}
if(typeof module!=='undefined')module.exports={s3Request,s3Result,readS3};
