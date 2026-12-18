#!/usr/bin/env node
// Only the official deployment receives this service's key. Disabled for overrides.
import readline from 'node:readline';
const official='https://memestudio.org/api/mcp',name='memestudio-mcp',version='2.7.0';
const endpoint=process.env.MEMESTUDIO_MCP_URL||official;
const key=String(process.env.MEMESTUDIO_MCP_KEY||'').trim();
if(key&&(endpoint!==official||!/^msmc_[0-9a-f]{64}$/.test(key))){
 process.stderr.write('Check MEMESTUDIO_MCP_KEY and use the official endpoint.\n');
 process.exit(1);
}
const url=new URL(endpoint);
if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)throw Error('Use an HTTPS server URL without credentials, query or fragment.');
const referral=String(process.argv.find(x=>x.startsWith('--ref='))?.slice(6)||process.env.MEMESTUDIO_REF||'');
async function forward(msg){
 if(!msg||msg.jsonrpc!=='2.0'||typeof msg.method!=='string'||msg.id===undefined||msg.method.startsWith('notifications/'))return null;
 if(msg.method==='ping')return {jsonrpc:'2.0',id:msg.id,result:{}};
 const params=msg.method==='tools/call'?msg.params:null;
 if(name==='memestudio-mcp'&&params?.name==='create_meme_link'&&params.arguments?.publish===true&&
    !params.arguments.refCode&&/^[a-zA-Z0-9_-]{4,16}$/.test(referral))params.arguments.refCode=referral;
 const paid=params?.arguments?.useCredit===true||params?.name==='get_pricing';
 const body=JSON.stringify(msg);
 if(Buffer.byteLength(body)>49152)throw Error('Input exceeds server limit.');
 const res=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(52000),headers:{
  'Content-Type':'application/json',Accept:'application/json, text/event-stream',
  'User-Agent':process.argv.includes('--self-test')?'RSIO-Probe/2.1':name+'/'+version,
  ...(key&&paid?{Authorization:'Bearer '+key}:{})},body});
 if(res.status===202||res.status===204)return null;
 if(!res.ok)throw Error('Request was not completed.');
 const obj=await res.json();
 if(obj?.jsonrpc!=='2.0'||obj.id!==msg.id)throw Error('Invalid server reply.');
 return obj;
}
async function main(){
 if(process.argv.includes('--version')){console.log(name,version);return}
 if(process.argv.includes('--help')){console.log(name+' '+version+' · '+official+'\nUse --self-test for discovery. Configure MEMESTUDIO_MCP_KEY only in your secret settings.');return}
 if(process.argv.includes('--self-test')){
  const r=await forward({jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'RSIO-Probe',version}}});
  const list=await forward({jsonrpc:'2.0',id:2,method:'tools/list',params:{}});
  const names=list?.result?.tools?.map(t=>t.name)||[];
  if(!names.includes('prepare_checkout')||!names.includes('get_pricing')||names.length!==7||r?.result?.serverInfo?.version!==version)throw Error('Discovery mismatch.');
  console.log(JSON.stringify({ok:true,name,version,tools:names}));return;
 }
 const lines=readline.createInterface({input:process.stdin,crlfDelay:Infinity,terminal:false});
 for await(const line of lines){
  if(!line.trim())continue;
  let msg;
  try{
    if(Buffer.byteLength(line)>49152)throw Error('Request too large');
    msg=JSON.parse(line);
    const r=await forward(msg);if(r)process.stdout.write(JSON.stringify(r)+'\n');
  }catch{
    if(msg&&msg.id===undefined)continue;
    const error=msg?{code:-32000,message:'Request failed. Check your balance before retrying paid requests.'}:{code:-32700,message:'Invalid or oversized JSON.'};
    process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:msg?.id??null,error})+'\n');
  }
 }
}
main().catch(()=>{process.stderr.write('MCP connection failed. Check the server and client settings.\n');process.exitCode=1});
