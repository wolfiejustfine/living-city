import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tileStore} from './ranges.js';

const data=Uint8Array.from({length:196608},(_,i)=>i%251);
const files={packs:['data/city.bin'],index:{
  'meta.json':[0,0,100], 'g/1_0.bin':[0,100,900],
  'g/2_0.bin':[0,1000,700], 'g/3_0.bin':[0,1700,1800],
  'g/4_0.bin':[0,3500,192108], 'g/5_0.bin':[0,195608,1000]
}};
const queue=(...xs)=>xs.map(tx=>({tx,ty:0,kind:'g'}));
const sample=async (store,i)=>{
  const key='g/'+i+'_0.bin';
  const [,start,n]=files.index[key];
  const bytes=await store.bytes('https://host/city/'+key+'?v=1');
  assert.deepEqual(new Uint8Array(bytes),data.slice(start,start+n));
  // Transferring a buffer to a decoder must not detach the cached pack.
  structuredClone(bytes,{transfer:[bytes]});
};
function server(log){
  return async (url,{headers})=>{
    assert.equal(url,files.packs[0]);
    log.push(headers?.Range);
    if(!headers)return new Response(data);
    const [x,y]=headers.Range.slice(6).split('-').map(Number);
    return new Response(data.slice(x,y+1),{status:206,headers:{'Content-Range':'bytes '+x+'-'+y+'/'+data.length}});
  };
}
test('neighbours share an in-flight range and a skipped tile reuses its bytes',async()=>{
  const log=[],store=tileStore(files,server(log));
  store.plan(queue(3,1,5));
  await Promise.all([1,3,5].map(i=>sample(store,i)));
  store.plan(queue(2,1));
  await sample(store,2);await sample(store,1);
  assert.deepEqual(log,['bytes=100-3499','bytes=195608-196607']);
});
test('a host ignoring ranges supplies one reusable full pack',async()=>{
  let n=0;
  const store=tileStore(files,async()=>{n++;return new Response(data);});
  store.plan(queue(2));
  await sample(store,2);await sample(store,5);assert.equal(n,1);
});
test('wrong offsets, short ranges and rejected requests retry with validated full data',async()=>{
  for(const fail of [()=>new Response(data.slice(0,700),{status:206,headers:{'Content-Range':'bytes 0-699/'+data.length}}),
    ()=>new Response(data.slice(1000,1200),{status:206,headers:{'Content-Range':'bytes 1000-1699/'+data.length}}),
    ()=>new Response(null,{status:416}),()=>{throw Error('offline');}]){
    let n=0;
    const store=tileStore(files,async(_url,{headers})=>{n++;return headers?fail():new Response(data);});
    store.plan(queue(2));
    await sample(store,2);await sample(store,1);assert.equal(n,2);
  }
});
test('a failed pack is removed from cache and invalid keys do not fetch',async()=>{
  let n=0;
  const store=tileStore(files,async()=>new Response(n++?data:data.slice(0,40)));
  await assert.rejects(store.bytes('/city/g/6_0.bin'),/Unknown tile/);
  await assert.rejects(store.bytes('/city/meta.json'),/Truncated/);
  await sample(store,3);assert.equal(n,2);
});
test('Mobile planner skips a 12 KiB gap, then reuses each span when moving back',async()=>{
 const log=[],f={packs:files.packs,index:{'g/0_0.bin':[0,0,500],'g/1_0.bin':[0,500,12288],'g/2_0.bin':[0,12788,500],'g/3_0.bin':[0,13288,data.length-13288]}};
 const store=tileStore(f,server(log));
 store.plan(queue(0,2));
 for(const i of [0,2,2,0]){
  const [,start,n]=f.index['g/'+i+'_0.bin'];
  assert.deepEqual(new Uint8Array(await store.bytes('/city/g/'+i+'_0.bin')),data.slice(start,start+n));
 }
 assert.deepEqual(log,['bytes=0-499','bytes=12788-13287']);
});
