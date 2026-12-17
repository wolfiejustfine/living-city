import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {sites,replaceFootprints} from './index.js';
import {grade,deck,axis,west,east,truss,railPoint} from './bridge.js';
import {ribbons} from '../motion/paths.js';

const city=JSON.parse(readFileSync(new URL('../city.json',import.meta.url)));
const rails=JSON.parse(readFileSync(new URL('../motion/rails.json',import.meta.url)));
const tiles=process.env.TILES_DIR;
function read(kind,tx,ty){
  const b=gunzipSync(readFileSync(join(tiles,'city',kind,tx+'_'+ty+'.bin.gz')));
  return decodeTile(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)).s;
}

test('landmark geometry has finite normals, positions and matching vertex attributes',()=>{
  for(const build of [...sites.map(s=>s.model),truss]){
    const g=build(),n=g.attributes.position.count;
    assert.ok(n>300&&n<50000);
    assert.equal(n%3,0);
    for(const key of ['position','normal','col','glow']){
      assert.equal(g.attributes[key].count,n);
      assert.ok(g.attributes[key].array.every(Number.isFinite));
    }
    assert.ok(g.boundingBox.min.y<0&&g.boundingBox.max.y>0);
  }
});
test('all four building views target the matching footprint',()=>{
  const poses=new Map(city.places);
  for(const a of sites){
    const p=poses.get(a.name);
    assert.ok(Math.hypot(p.x-a.x,p.z-a.z)<12);
  }
});
test('both train paths stay inside the trusses, independently of highway traffic',()=>{
  for(const line of rails){
    let n=0;
    for(const p of line){
      const [x,y,z]=railPoint(p);
      if(x<west||x>east||z> -5200)continue;
      assert.ok(Math.abs(z-axis(x))<6.2);
      assert.equal(y,48);
      assert.equal(deck(x,0,true)-y,12.5);
      n++;
    }
    assert.ok(n>290);
  }
  assert.equal(deck(-7110,31,true),31);
  assert.equal(deck(-3700,59,false),59);
});
test('baked bridge meshes and vehicle sampler agree on both levels',{skip:!tiles},()=>{
  const s=read('g',-6,6),t={tx:-6,ty:6,cx:-5500,cz:-6500};
  grade(t,s);
  for(const train of [true,false]){
    const lines=ribbons(t,s,train).filter(l=>l.points.some(([x,,z])=>x>west&&x<east&&Math.abs(z-axis(x))<16));
    assert.equal(lines.length,train?2:1);
    for(const l of lines)for(const [x,y] of l.points)
      if(x>west+2&&x<east-2)assert.equal(y,train?48:60.5);
  }
});
test('generic footprints are removed without dropping the surrounding blocks',{skip:!tiles},()=>{
  for(const a of sites)for(const kind of ['b','m','l']){
    const size=kind==='l'?4000:1000,tx=Math.floor(a.x/size),ty=Math.floor(-a.z/size);
    const s=read(kind,tx,ty),before=s.i.length;
    const t={kind,cx:(tx+.5)*size,cz:-(ty+.5)*size};
    replaceFootprints(t,s);
    assert.ok(s.i.length>0&&s.i.length<before,a.name+' '+kind+' '+before+' → '+s.i.length);
    assert.equal(s.i.length%3,0);
    const after=s.i.length;
    replaceFootprints(t,s);assert.equal(s.i.length,after);
  }
});
