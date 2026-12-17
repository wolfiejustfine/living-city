import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {circuit,iceFraction,surface} from './river-paths.js';

test('calendar uses Khabarovsk midnight and keeps ice in range',()=>{
  const at=(m,d,h=0)=>iceFraction(Date.UTC(2026,m-1,d,h-10));
  assert.equal(at(1,1),1);
  assert.equal(at(4,13),1);
  assert.equal(at(4,21),.5);
  assert.equal(at(4,29),0);
  assert.equal(at(8,15),0);
  assert.equal(at(11,6),0);
  assert.ok(at(11,6,1)>0);
  assert.equal(at(11,14),.5);
  assert.equal(at(11,22),1);
  assert.equal(at(12,31),1);
});

test('both circuits have a continuous position and heading through each lap',()=>{
  for(const name of ['ferry','barge']){
    const {at,length}=circuit(name);
    assert.ok(length>8000);
    assert.deepEqual(at(length),at(0));
    const a=at(-1),b=at(1);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>1.99);
    for(let i=0;i<length;i+=11){
      const p=at(i),q=at(i+1);
      const ds=Math.hypot(p.x-q.x,p.z-q.z);
      assert.ok(ds>.99&&ds<1.001);
    }
  }
});

test('height interpolation ignores degenerate triangles and land',()=>{
  const h=surface(-1500,500,[0,16,0,0,16,32,0,0,0,48,16,0],[0,1,1,0,1,2]);
  assert.equal(h(-1499.75,500.25),1.75);
  assert.equal(h(-1500,501),3);
  assert.equal(h(-1499,501),undefined);
});

test('each hull remains over the baked water mesh along the full circuit',
  {skip:!process.env.TILES_DIR},async()=>{
    const {decodeTile}=await import('../../../web/src/engine/codec.ts');
    const data=new Map();
    function water(x,z){
      const tx=Math.floor(x/1000),ty=Math.floor(-z/1000),key=tx+'_'+ty;
      if(!data.has(key)){
        const compressed=readFileSync(join(process.env.TILES_DIR,'city/g',key+'.bin.gz'));
        const b=gunzipSync(compressed);
        const {s}=decodeTile(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));
        data.set(key,surface(tx*1000+500,-ty*1000-500,s.wp,s.wi));
      }
      return data.get(key)(x,z);
    }
    for(const name of ['ferry','barge']){
      const {at,length}=circuit(name);
      const half=name==='ferry'?18:45,width=name==='ferry'?4:7;
      for(let s=0;s<length;s+=5){
        const {x,z}=at(s),a=at(s-half),b=at(s+half),d=Math.hypot(b.x-a.x,b.z-a.z);
        const nx=(b.x-a.x)/d,nz=(b.z-a.z)/d;
        for(const [l,w] of [[0,0],[half,width],[half,-width],[-half,width],[-half,-width]]){
          const h=water(x+nx*l-nz*w,z+nz*l+nx*w);
          assert.ok(Number.isFinite(h),name+' near '+s+' m');
        }
      }
    }
  });
