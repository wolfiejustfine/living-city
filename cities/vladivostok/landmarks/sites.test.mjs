import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {sites,replaceFootprints} from './index.js';
import {indexPlace,lookup} from '../i18n/places.js';
import {rad} from './kit.js';
const get=name=>JSON.parse(readFileSync(new URL('../'+name+'.json',import.meta.url)));
test('Five distinct targets, bilingual descriptions, camera presets and aliases',()=>{
 const g=get('tours'),views=[...g.tours[0].stops,...g.landmarks],places=new Map(get('city').places);
 assert.equal(g.tours[0].stops.length,8);
 assert.equal(sites.length,5);
 assert.equal(new Set(views.map(v=>v.id)).size,views.length);
 const index=[...places.keys()].map(n=>indexPlace({n}));
 for(const a of sites){
  const v=views.find(v=>v.id===a.id),p=places.get(v.n);
  assert.deepEqual([p.x,p.z,v.x,v.z],[a.x,a.z,a.x,a.z]);
  assert.ok(p.dist>33&&v.t.length>30&&v.en.length>30&&!/[а-яё]/i.test(v.en));
  const q={station:'railway',arch:'triumphal',terminal:'marine passenger',s56:'с56',stage:'Mariinsky'}[a.id];
  assert.equal(lookup(index,q,1)[0].n,v.n);
 }
});
test('Both levels build finite geometry and the coarse level costs less',()=>{
 for(const a of sites){
  const counts=[true,false].map(flag=>{
   const geo=a.model(flag);
   const p=geo.getAttribute('position');
   for(const attr of Object.values(geo.attributes)){
    assert.equal(attr.count,p.count);assert.ok(attr.array.every(Number.isFinite));
   }
   geo.computeBoundingBox();const {min,max}=geo.boundingBox;
   assert.ok(min.y<0&&max.y>a.lift&&max.x-min.x>=a.w*.85);
   return p.count/3;
  });
  assert.ok(counts[0]<counts[1]&&counts[1]<18000);
 }
});
test('Snapshot replacement removes only complete footprints across b, m, l and their pick entries',()=>{
 const totals=[],sources=process.env.TILES_DIR+'/city';
 for(const kind of ['b','m','l']){
  let picks=0;
  const count=sites.map(()=>0),size=kind==='l'?4000:1000;
  for(const name of readdirSync(sources+'/'+kind)){
   if(!name.endsWith('.bin.gz'))continue;
   const [x,y]=name.split('.')[0].split('_').map(Number);
   const tile={kind,cx:(x+.5)*size,cz:-(y+.5)*size};
   const near=sites.filter(a=>Math.abs(a.x-tile.cx)<size/2+200&&Math.abs(a.z-tile.cz)<size/2+200);
   if(!near.length)continue;
   const {s}=decodeTile(Uint8Array.from(gunzipSync(readFileSync(sources+'/'+kind+'/'+name))).buffer);
   const old=s.i.slice(),oldPicks=s.info?.length||0;
   const drop=new Set();
   for(const a of near){
    const c=Math.cos(rad(a.yaw)),sn=Math.sin(rad(a.yaw));
    const hit=k=>{
     const x=tile.cx+s.p[old[k]*4]/16-a.x,z=tile.cz+s.p[old[k]*4+2]/16-a.z;
     return Math.abs(x*c-z*sn)<=a.w/2+.24&&Math.abs(x*sn+z*c)<=a.d/2+.24;
    };
    for(let k=0;k<old.length;k+=3){
     const n=+hit(k)+hit(k+1)+hit(k+2);
     if(!n)continue;
     assert.equal(n,3,'partial footprint at '+a.id+' / '+name);
     drop.add(k);count[sites.indexOf(a)]++;
    }
   }
   replaceFootprints(tile,s);
   let j=0;
   for(let k=0;k<old.length;k+=3)if(!drop.has(k))for(let v=0;v<3;v++)assert.equal(old[k+v],s.i[j++]);
   assert.equal(j,s.i.length);
   picks+=(oldPicks-(s.info?.length||0))/7;
   replaceFootprints(tile,s);assert.equal(j,s.i.length);
  }
  totals.push([...count,picks]);
 }
 assert.deepEqual(totals,[[22,16,46,39,14,5],[22,10,10,10,10,0],[22,10,10,10,0,0]]);
});
test('A boundary footprint is removed from both tiles without a centroid shortcut',()=>{
 const a=sites[4];
 for(const kind of ['b','m','l'])for(const sign of [-1,1]){
  const off=(kind==='l'?2000:500)*sign;
  const tile={kind,cx:a.x+off,cz:a.z},s={i:new Uint16Array([0,1,2,0,1,3]),p:[-off*16,0,0,0,-off*16+1,0,0,0,-off*16,0,1,0,-off*16+160,0,1,0]};
  replaceFootprints(tile,s);assert.deepEqual([...s.i],[0,1,3]);
 }
});
