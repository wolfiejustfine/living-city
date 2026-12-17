import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {flight,director} from './flight.js';
import {decodeHeight,decodeTile} from '../../../web/src/engine/codec.ts';
import {landmarks} from '../landmarks/index.js';
import {Group,Matrix4} from 'three';

const get=name=>JSON.parse(readFileSync(new URL('../'+name+'.json',import.meta.url)));
const city=get('city'),guide=get('tours').tours[0],places=new Map(city.places);
const poses=guide.stops.map(a=>places.get(a.n));
const a=poses[0],b=poses[1];
function mock(){
 const rig={pose:{...a},snap(p){this.pose={...p}}};
 let count=0;
 const ctrl=director(rig,()=>{++count;ctrl.visit(a,true)},()=>{});
 return {rig,ctrl,times:()=>count};
}
test('Stable addresses, both languages, unique stops and legible holds',()=>{
 assert.equal(guide.id,'pregolya');
 assert.deepEqual(guide.stops.map(p=>p.id),['fish', 'hotel', 'lighthouse', 'honey', 'cathedral', 'kant', 'exchange', 'ocean', 'double', 'port']);
 for(const {seconds,en,t} of guide.stops){
  assert.ok(en&&t&&seconds>=Math.max(t.length,en.length)/17);
 }
});
test('View indices and centre of every flight stay inside the local tile grid',()=>{
 const views=get('views');
 assert.deepEqual(views.map(v=>v.id),['kant', 'cathedral', 'honey', 'river', 'port', 'fish', 'jubilee', 'wooden', 'exchange', 'ocean', 'double', 'gate', 'church', 'station', 'overview', 'lighthouse', 'hotel']);
 const m=JSON.parse(readFileSync(process.env.TILES_DIR+'/city/meta.json'));
 for(const stop of guide.stops){
  assert.equal(views.find(v=>v.id===stop.id).n,stop.n);
  const target=places.get(stop.n);
  assert.deepEqual([stop.x,stop.z],[target.x,target.z]);
  for(const from of [city.view.openPhone,...places.values()]){
   const f=flight(from,target);
   for(let j=0;j<=60;j++){
    const p=f.at(j*f.duration/60);
    assert.ok(p.x>m.gx0+500&&p.x<m.gx0+m.cell*(m.gw-1)-500);
    assert.ok(-p.z>m.gn0+500&&-p.z<m.gn0+m.cell*(m.gh-1)-500);
   }
  }
 }
});
test('Every jump lands on the requested pose, without a long rotation or reversed zoom',()=>{
 for(const a of poses)for(const b of poses){
  const f=flight(a,b);
  assert.deepEqual(f.at(0),a);assert.deepEqual(f.at(f.duration),b);
  let prev=a.az,travel=0;
  for(let i=1;i<=200;i++){
   const p=f.at(i*f.duration/200);
   travel+=Math.abs((p.az-prev+540)%360-180);prev=p.az;
   assert.ok(p.tilt>=12&&p.tilt<=89&&p.dist>=Math.min(a.dist,b.dist)-1e-5);
   assert.ok(Object.values(p).every(Number.isFinite));
  }
  assert.ok(travel<=180.00001);
 }
});
test('Pause mid-flight, hidden tabs, resumption and late data',()=>{
 const {rig,ctrl,times}=mock();
 ctrl.visit(b,false,10);ctrl.play();ctrl.tick(1,true,false);
 const still=rig.pose;assert.notDeepEqual(still,a);assert.notDeepEqual(still,b);
 ctrl.pause();ctrl.tick(20,true,false);assert.deepEqual(still,rig.pose);
 ctrl.play();ctrl.tick(50,true,true);assert.deepEqual(still,rig.pose);
 ctrl.tick(9,true,false);assert.deepEqual(rig.pose,b);
 ctrl.tick(2,false,false);assert.equal(ctrl.progress,0);
 ctrl.tick(5,true,false);assert.equal(ctrl.progress,.5);
 ctrl.pause();ctrl.tick(10,true,false);assert.equal(times(),0);
 ctrl.play();ctrl.tick(5,true,false);assert.equal(times(),1);
});
test('Gestures detach, exit clears pending advance, reduced motion jumps without a flight',()=>{
 const {rig,ctrl,times}=mock();
 ctrl.visit(b,true);assert.equal(ctrl.flying,false);assert.deepEqual(rig.pose,b);
 ctrl.visit(a,false);ctrl.play();ctrl.tick(.7,true,false);
 const pose=rig.pose;
 ctrl.manual();ctrl.tick(90,true,false);
 assert.equal(ctrl.detached,true);assert.deepEqual(rig.pose,pose);
 ctrl.visit(a,false);ctrl.finishLeg();assert.deepEqual(rig.pose,a);
 ctrl.play();ctrl.stop();ctrl.tick(90,true,false);assert.equal(times(),0);
});
test('Auto-tour reaches the port once, keeps the final stop and can be replayed',()=>{
 const rig={pose:{...a},snap(p){this.pose={...p}}};
 const path=[];
 function jump(i){path.push(i);ctrl.visit(poses[i],false,guide.stops[i].seconds)}
 const ctrl=director(rig,()=>path.at(-1)===9?ctrl.stop():jump(path.at(-1)+1),()=>{});
 for(let r=1;r<=2;r++){
  jump(0);ctrl.play();
  for(let i=0;i<11000;i++)ctrl.tick(.02,true,false);
  assert.equal(ctrl.playing,false);assert.deepEqual(rig.pose,poses.at(-1));
  assert.deepEqual(path.slice(-10),[0,1,2,3,4,5,6,7,8,9]);assert.equal(path.length,r*10);
 }
});
test('Sample the eye path over baked terrain and indexed roofs in both directions',()=>{
 const root=process.env.TILES_DIR+'/city/';
 const raw=k=>Uint8Array.from(gunzipSync(readFileSync(root+k+'.gz'))).buffer;
 const m=JSON.parse(readFileSync(root+'meta.json')),H=decodeHeight(raw('height.bin'),m.gw,m.gh);
 const h=(x,z)=>{
  const u=Math.min(m.gw-1,Math.max(0,Math.round((x-m.gx0)/m.cell)));
  const v=Math.min(m.gh-1,Math.max(0,Math.round((-z-m.gn0)/m.cell)));
  return Math.max(0,H[v*m.gw+u]/16);
 };
 const boxes=new Map();
 for(const [tx,ty] of m.tiles.b){
  const I=decodeTile(raw('b/'+tx+'_'+ty+'.bin')).s.info;
  for(let k=0;k<I.length;k+=7){
   const x=tx*1000+500,z=-ty*1000-500;
   const box=[x+I[k]/4,z-I[k+3]/4,x+I[k+2]/4,z-I[k+1]/4,I[k+5]/4];
   for(let i=Math.floor(box[0]/1000);i<=Math.floor(box[2]/1000);i++)
    for(let j=Math.floor(box[1]/1000);j<=Math.floor(box[3]/1000);j++){
     const key=i+100*j;if(!boxes.has(key))boxes.set(key,[]);
     boxes.get(key).push(box);
    }
  }
 }
 const en={scene:new Group(),city:{height:h},rig:{},casters:[]};
 landmarks(en);
 const models=[];
 for(const mesh of en.casters){
  mesh.geometry.computeBoundingBox();
  for(let i=0;i<mesh.count;i++){
   const mat=new Matrix4();mesh.getMatrixAt(i,mat);
   models.push(mesh.geometry.boundingBox.clone().applyMatrix4(mat));
  }
 }
 const rad=Math.PI/180;
 let minimum=Infinity;
 const portrait=poses.map(p=>({...p,dist:p.dist*1.16*820/366}));
 const paths=[[city.view.open,...poses],[...poses].reverse(),[city.view.openPhone,...portrait],[...portrait].reverse()];
 for(const views of [poses,portrait])for(const a of views)for(const b of views)if(a!==b)paths.push([a,b]);
 for(const seq of paths){
  let y=h(seq[0].x,seq[0].z);
  for(let i=1;i<seq.length;i++){
   const leg=flight(seq[i-1],seq[i]);
   for(let n=0;n<=240;n++){
    const p=leg.at(n*leg.duration/240);
    const ground=h(p.x,p.z);
    const target=en.rig.focusHeight(p)??ground;
    y+=(target-y)*(1-Math.exp(-4*leg.duration/240));
    const reach=p.dist*Math.cos(p.tilt*rad);
    const x=p.x-reach*Math.sin(p.az*rad),z=p.z+reach*Math.cos(p.az*rad);
    let floor=h(x,z);
    for(const [x0,z0,x1,z1,roof] of boxes.get(Math.floor(x/1000)+100*Math.floor(z/1000))||[])
     if(x>=x0&&x<=x1&&z>=z0&&z<=z1)floor=Math.max(floor,roof);
    for(const {min,max} of models)if(x>=min.x&&x<=max.x&&z>=min.z&&z<=max.z)floor=Math.max(floor,max.y);
    const margin=y+p.dist*Math.sin(p.tilt*rad)-floor;
    minimum=Math.min(minimum,margin);
    assert.ok(margin>10,JSON.stringify({i,n,x,z,margin,p,from:seq[i-1],to:seq[i]}));
   }
  }
 }
 console.log('Minimum sampled clearance (m)',minimum.toFixed(1));
});
test('A return from each corner keeps the focal point inside the map and uses the short turn',()=>{
 const m=JSON.parse(readFileSync(process.env.TILES_DIR+'/city/meta.json'));
 const xmin=m.gx0+500,xmax=m.gx0+m.cell*(m.gw-1)-500;
 const zmin=500-m.gn0-m.cell*(m.gh-1),zmax=-m.gn0-500;
 for(const x of [xmin,xmax])for(const z of [zmin,zmax])for(const target of poses){
  const f=flight({x,z,az:721,dist:1800,tilt:60},target);
  for(let n=0;n<100;n++){
   const p=f.at(f.duration*n/100);
   assert.ok(p.x>=xmin&&p.x<=xmax&&p.z>=zmin&&p.z<=zmax);
   assert.ok(Math.abs(p.az-721)<=180&&p.tilt<=89);
  }
  assert.deepEqual(f.at(f.duration),target);
 }
});
