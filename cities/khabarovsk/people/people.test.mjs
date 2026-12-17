import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {Group} from 'three';
import {paths,groups,footfall,ground,fitPaths} from './paths.js';
import {figures,joint} from './figures.js';
import {promenade} from '../lighting/promenade.js';
import {surface} from '../motion/river-paths.js';

test('daily profile, weekend and winter adjustments',()=>{
  assert.ok(footfall(16,3,false,false)>footfall(3,3,false,false));
  assert.ok(footfall(11,6,false,false)>footfall(11,2,false,false));
  assert.ok(footfall(14,2,true,true)<footfall(14,2,true,false));
  for(let i=0;i<24;i++)assert.equal(footfall(i+24,0,true,true),footfall(i,0,true,true));
});
test('circuits wrap continuously and keep cyclists on wide paths',()=>{
  const flows=groups();
  assert.equal(paths.length,12);
  assert.deepEqual(flows.filter(g=>g.bike).map(g=>g.id),['amur','dynamo']);
  for(const {route} of flows){
    const first=route.at(0),last=route.at(route.length-.001);
    assert.ok(Math.hypot(first.x-last.x,first.z-last.z)<.003);
    for(let d=0;d<route.length;d+=.75){
      const a=route.at(d),b=route.at(d+.1);
      assert.ok(Math.abs(Math.hypot(a.dx,a.dz)-1)<1e-5);
      assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.3);
    }
  }
});
test('leg bends forward with constant upper and lower bone lengths',()=>{
  const [y,z]=joint(.89,0,.1,.18,.447,1);
  assert.ok(z<0);
  assert.ok(Math.abs(Math.hypot(.89-y,z)-.447)<1e-6);
  assert.ok(Math.abs(Math.hypot(.1-y,.18-z)-.447)<1e-6);
});
test('animated body and wheels change pose without allocating new meshes each frame',()=>{
  const scene=new Group(),models=figures({scene});
  function frame(d){
    for(const bike of [false,true])models.draw({x:1,z:2,dx:1,dz:0},42,.07,bike,d,.2,0);
    models.flush();
    return scene.children[0].children.flatMap(m=>Array.from(m.instanceMatrix.array.slice(0,m.count*16)));
  }
  const a=frame(0),b=frame(.24);
  assert.ok(a.every(Number.isFinite)&&b.every(Number.isFinite));
  assert.equal(a.length,b.length);
  assert.notDeepEqual(a,b);
  models.flush();
  assert.ok(scene.children[0].children.every(o=>!o.visible));
});
test('paths stay on walkable surfaces above the baked ground and clear the river, roads and lamps',
  {skip:!process.env.TILES_DIR},()=>{
  const cache=new Map(),lights=promenade();
  function get(x,z){
    const i=Math.floor(x/1000),j=Math.floor(-z/1000),key=i+'_'+j;
    if(!cache.has(key)){
      const buffer=gunzipSync(readFileSync(join(process.env.TILES_DIR,'city','g',key+'.bin.gz')));
      const {s}=decodeTile(Uint8Array.from(buffer).buffer);
      const t={cx:i*1000+500,cz:-j*1000-500},height=ground(t,s);
      const layer=types=>{
        const indices=[];
        for(let k=0;k<s.oi.length;k+=3)if(types.includes(s.oa[4*s.oi[k]]))indices.push(s.oi[k],s.oi[k+1],s.oi[k+2]);
        return surface(t.cx,t.cz,s.op,indices);
      };
      fitPaths(t,s,height);
      assert.equal(s.op.length,s.oa.length);
      assert.ok(s.oi.every(v=>v*4<s.op.length));
      cache.set(key,{height,base:surface(t.cx,t.cz,s.bp,s.bi),path:layer([17,28]),road:layer([30,31,32]),
        water:s.wp?surface(t.cx,t.cz,s.wp,s.wi):()=>undefined});
    }
    return cache.get(key);
  }
  for(const {route,id} of groups()){
    for(let d=.25;d<route.length;d+=2){
      const {x,z}=route.at(d),t=get(x,z);
      assert.ok(Number.isFinite(t.path(x,z)),id+' path '+d);
      assert.equal(t.road(x,z),undefined,id+' road '+d);
      assert.equal(t.water(x,z),undefined,id+' water '+d);
      assert.ok(Math.abs(t.height(x,z)-t.base(x,z))<.001,id+' height '+d);
      if(id==='amur')assert.ok(lights.every(([X,Z])=>Math.hypot(x-X,z-Z)>.8));
    }
  }
});
