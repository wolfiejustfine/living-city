import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group,Ray,Vector3,Matrix4} from 'three';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {landmarks} from './index.js';
import sites from './sites.json' with {type:'json'};
import views from '../views.json' with {type:'json'};
import {yards,honey} from './industrial.js';
const engine={scene:new Group(),city:{height:()=>2},rig:{},casters:[]};
const pick=landmarks(engine);
engine.scene.updateMatrixWorld(true);
const ray=(x,z)=>new Ray(new Vector3(x,120,z),new Vector3(0,-1,0));
test('All waterfront models have finite geometry, valid bounds, bilingual cards and night materials',()=>{
 const ids=new Set(views.filter(a=>a.en&&a.t).map(a=>a.id));
 assert.equal(ids.size,17);
 for(const m of engine.casters){
  assert.ok(ids.has(m.userData.site));
  assert.ok(m.boundingSphere.radius>1&&m.boundingSphere.radius<1500);
  assert.ok(m.frustumCulled);
  for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite));
  assert.ok(m.geometry.attributes.glow.array.every(v=>v>0));
  for(let i=0;i<m.count;i++){
   const matrix=new Matrix4();m.getMatrixAt(i,matrix);assert.ok(Math.abs(matrix.determinant()-1)<1e-5);
  }
 }
 assert.equal(engine.casters.find(m=>m.userData.site==='double').count,1);
 assert.equal(engine.casters.find(m=>m.count===yards.length).count,13);
});
test('Ray picking selects the hand-built structures including both banks and the seam at x=1000',()=>{
 for(const [name,[x,z]] of Object.entries(sites)){
  const id=['exchange','cathedral','lighthouse','hotel'].includes(name)?name:['shed','cold'].includes(name)?'port':'fish';
  assert.equal(pick(ray(name==='hotel'?1133:x,name==='hotel'?337:z))?.site,id,name);
 }
 assert.equal(pick(ray(-547.25,32))?.site,'double');
 for(const u of [-18,-16,11])assert.equal(pick(ray(1017.27+Math.cos(.106)*u-3.76*Math.sin(.106),24.72+u*Math.sin(.106)+3.76*Math.cos(.106)))?.site,'honey');
});
test('Decorative rails stay on the deck at the launch crossing',()=>{
 const p=honey().attributes.position;
 for(let i=0;i<p.count;i++){
  assert.ok(Math.abs(p.getZ(i))>3.32);
  if(Math.abs(p.getX(i))<4)assert.ok(p.getY(i)>4);
 }
});
const loc=process.env.TILES_DIR;
for(const layer of ['b','m','l'])test('No original roofs in any '+layer+' tile or neighbouring pick index',{skip:!loc},()=>{
 const dir=join(loc,'city',layer),size=layer==='l'?4000:1000;
 let count=0;
 const checks=Object.entries(sites).map(([id,[x,z]])=>id==='hotel'?[id,1133,337]:[id,x,z]);
 for(const name of readdirSync(dir).filter(n=>n.endsWith('.bin.gz'))){
  const [tx,ty]=name.split('.')[0].split('_').map(Number),cx=(tx+.5)*size,cz=-(ty+.5)*size;
  const {s}=decodeTile(Uint8Array.from(gunzipSync(readFileSync(join(dir,name)))).buffer);
  const a=s.p,I=s.i;count++;
  for(const [label,x,z] of checks){
   if(Math.abs(cx-x)>size/2+310||Math.abs(cz-z)>size/2+310)continue;
   if(s.info)for(let k=0;k<s.info.length;k+=7){
    const t=s.info;
    assert.ok(!(cx+t[k]/4<x&&cx+t[k+2]/4>x&&cz-t[k+1]/4>z&&cz-t[k+3]/4<z),label+' pick '+name);
   }
   const X=(x-cx)*16,Z=(z-cz)*16;
   for(let j=0;j<I.length;j+=3){
    const p=I[j]*4,q=I[j+1]*4,r=I[j+2]*4;
    if(Math.max(a[p],a[q],a[r])<X||Math.min(a[p],a[q],a[r])>X)continue;
    const edge=(u,v)=>(a[v]-a[u])*(Z-a[u+2])-(a[v+2]-a[u+2])*(X-a[u]);
    const d=edge(p,q),e=edge(q,r),f=edge(r,p);
    if(Math.abs(d+e+f)<1e-4)continue;
    assert.ok(Math.min(d,e,f)<0&&Math.max(d,e,f)>0,label+' roof '+name);
   }
  }
 }
 assert.ok(count>=16);
});
