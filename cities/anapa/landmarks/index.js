import {Color,Group,Matrix4,Raycaster} from 'three';
import {Batch} from '../../../web/src/live/models.ts';
import {Kit} from './kit.js';

// Approximate silhouette on the measured OSM footprint. No live light signal.
export function tower(){
 const b=new Kit(),white='#fff9ea',ink='#222831',red='#a54435';
 b.lathe(0,0,[[-2,4.46],[.6,4.46],[1.2,3.8]],'#b9afa1',8);
 const r=y=>3.86-y*.081;
 for(let i=0;i<7;i++){
   const a=1.2+i*2.45;
   b.lathe(0,0,[[a,r(a)],[a+2.45,r(a+2.45)]],i%2?ink:white,8);
 }
 b.lathe(0,0,[[18.35,2.38],[18.9,3.2],[19.25,3.2],[19.25,1.66],[20.1,1.66]],ink,16);
 b.lathe(0,0,[[20.1,1.54],[22,1.54]],'#83adb5',16);
 b.lathe(0,0,[[22,1.85],[22.24,1.85],[23.25,.25],[23.6,.02]],red,16);
 for(let i=0;i<16;i++)b.turn(i*Math.PI/8,()=>{
   b.box(0,19.24,3.04,.08,.91,.08,ink);
   b.box(0,20.1,2.98,1.23,.09,.09,ink);
   if(i%2===0)b.box(0,20.1,1.55,.1,1.91,.1,ink);
 });
 return b.build();
}
export function lighthouse(en){
 const x=-1567.3,z=4890.3,y=en.city.height(x,z);
 const group=new Group(),caster=new Raycaster();
 en.scene.add(group);
 const geo=tower(),glow=geo.getAttribute("glow");
 for(let i=0;i<glow.count;i++)glow.setX(i,8);
 const model=new Batch(geo,false,group,obj=>en.casters.push(obj),1);
 model.add(new Matrix4().makeTranslation(x,y,z),new Color('white'),.5,0);
 model.flush();model.mesh.computeBoundingSphere();
 en.rig.focusHeight=p=>{
   const d=Math.hypot(p.x-x,p.z-z);
   if(d<18)return y+10.5*Math.min(1,(18-d)/13);
 };
 return ray=>{caster.ray.copy(ray);return caster.intersectObject(model.mesh,false)[0]};
}
