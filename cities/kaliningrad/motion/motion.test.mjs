import test from 'node:test';
import assert from 'node:assert/strict';
import {seaLine} from './sea.js';
import {train,rails,period,pose,railEnd,season,avenue,motor,sailing} from './profile.js';
import {demand} from './paths.js';
import {groups,paths,nearestOn,footfall} from '../people/paths.js';

test('Island and port courses close without a change of heading',()=>{
 for(const id of ['launch','harbour']){
  const line=seaLine(id);
  assert.deepEqual(line.at(0),line.at(line.length));
  for(let s=0;s<line.length;s++){
   const {x,z,dx,dz}=line.at(s),q=line.at(s+1);
   assert.ok(Math.abs(Math.hypot(dx,dz)-1)<1e-5);
   assert.ok(q.dx*dx+q.dz*dz>.995);
  }
 }
});
test('Car stays on the raised deck above both branches of the Pregolya',()=>{
 assert.ok(avenue.at(-1)[3]>605);
 let north=0,south=0;
 for(let t=0;t<63;t+=.05){
  const p=motor(t),q=motor(t+.05);
  assert.ok(Math.hypot(q.x-p.x,q.z-p.z)<.5&&Math.abs(q.y-p.y)<.13&&p.dz<0);
  if(p.z>26&&p.z<48){south++;assert.ok(p.y>6)}
  if(p.z<-240&&p.z>-286){north++;assert.ok(p.y>7)}
 }
 assert.ok(north>80&&south>40);
});
test('Daytime summer traffic includes extra vessels',()=>{
 assert.ok(sailing(13,false)>sailing(13,true)&&sailing(13,true)>sailing(23,true));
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
  assert.equal(g.bike,g.id==='bike');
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
