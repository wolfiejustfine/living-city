import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {seaLine} from './sea.js';
import {train,rails,period,pose,railEnd,season} from './profile.js';
import {demand,traffic,measure} from './paths.js';
import {groups,paths,nearestOn,footfall} from '../people/paths.js';
import {deckPath,crossings} from '../bridges.js';

test('Sea loops close, keep course through wrap and cross within the main spans',()=>{
 for(const [i,id] of ['ferry','container'].entries()){
  const line=seaLine(id),m=crossings[i];
  assert.deepEqual(line.at(0),line.at(line.length));
  let changes=0,prev;
  for(let s=0;s<=line.length+1;s+=1){
   const {x,z,dx,dz}=line.at(s),side=(x-m.x)*m.uz-(z-m.z)*m.ux;
   assert.ok(Math.abs(Math.hypot(dx,dz)-1)<1e-5);
   if(prev*side<0){
    changes++;
    assert.ok(Math.hypot(x-m.x,z-m.z)<m.span/2-70);
    assert.ok(m.deck-5>(i?21:10));
   }
   prev=side;
  }
  assert.equal(changes,2);
 }
});
test('Ship centre and hull remain inside baked shore mask',()=>{
 const buf=gunzipSync(readFileSync(join(process.env.TILES_DIR,'city/shore.bin.gz')));
 const [x0,z0,w,h,n,m]=Array.from({length:6},(_,i)=>buf.readFloatLE(i*4));
 for(const [id,r] of [['ferry',20],['container',52]]){
  const line=seaLine(id);
  for(let s=0;s<line.length;s++){
   const {x,z}=line.at(s);
   const v=buf[24+n*Math.floor((z-z0)*m/h)+Math.floor((x-x0)*n/w)];
   assert.ok(v*1800/255>r+15);
  }
 }
});
test('Deck paths meet terrain at both ends and have a level span in each direction',()=>{
 for(const m of crossings){
  const path=measure(deckPath(m,{height:()=>19}));
  assert.equal(path[0][1],19.5);assert.equal(path.at(-1)[1],19.5);
  const a=path[m.south.length],b=path[m.south.length+1];
  assert.ok(Math.abs(b[3]-a[3]-m.span)<.1);
  for(let s=a[3];s<b[3];s+=4){
   const p=pose(path,s,m.id==='golden'?2.35:3.3);
   assert.equal(p.y,m.deck);
   assert.ok(Math.abs((p.x-m.x)*m.uz-(p.z-m.z)*m.ux)<4);
  }
  let fwd=0,back=0;
  traffic({kind:32,info:4,width:26,points:path},10,.7,(_x,_y,_z,dx,dy,dz)=>{
   if(dx*m.ux+dz*m.uz>0)fwd++;else back++;
   assert.ok(Number.isFinite(dy));
  });
  assert.ok(fwd>10&&back>10);
 }
});
test('Station dwell and both cabs stay on one connected track throughout reversal',()=>{
 assert.ok(rails.every((p,i)=>!i||p[3]>rails[i-1][3]&&p[3]-rails[i-1][3]<26));
 assert.equal(train(24),railEnd);assert.equal(train(31),railEnd);
 assert.ok(train(36)<train(30));
 for(let t=0;t<period;t+=.1){
  const s=train(t);
  assert.ok(Math.abs(s-train(t+.1))<1.301);
  for(const d of [0,23,49,75,101,124]){
   const p=pose(rails,s-d,0,7);assert.ok(Object.values(p).every(Number.isFinite));
  }
 }
});
test('Walkers and cyclists stay on separate pavement and cycleway ribbons',()=>{
 for(const g of groups()){
  const path=paths.find(p=>p.id===g.id);
  assert.equal(g.bike,g.id==='island');
  for(let s=0;s<g.route.length;s+=.7){
   const p=g.route.at(s),q=g.route.at(s+.05);
   assert.ok(nearestOn(path,p.x,p.z).dist<(g.bike?1.25:2.5));
   assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<.25);
  }
 }
});
test('Presets use their own calendar, commuters and cyclists respond to season and hour',()=>{
 assert.equal(season(new Date(Date.UTC(2026,11,17))).winter,true);
 assert.equal(season(new Date(Date.UTC(2026,7,15))).winter,false);
 assert.ok(demand(17,1)>demand(17,6)&&demand(17,1)>demand(2,1));
 assert.ok(footfall(11,2,true,true)<footfall(11,2,true,false));
});
