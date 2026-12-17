import {Color,Group,Matrix4,Raycaster} from 'three';
import {Batch} from '../../../web/src/live/models.ts';
import {port,gate,church} from './models.js';
import {rad} from './kit.js';

// OSM minimum rotated rectangles in the city frame. y is a local model datum,
// lift is the camera target above it. Bounds are for the unrotated pick index.
export const sites=[
 {id:'port',model:port,x:-1082.62,z:3830.12,y:8.63,yaw:13.6,w:31.02,d:17.69,lift:7.3,span:36,bounds:[-1099.75,3818,-1065.5,3842.25]},
 {id:'gate',model:gate,x:-593.51,z:4046.86,y:14.68,yaw:86.1,w:13,d:13,lift:3.85,span:19,bounds:[-600.5,4040,-586.75,4053.75]},
 {id:'onuphrius',model:church,x:-744.88,z:4083.98,y:16.25,yaw:-4.32,w:23.17,d:17.38,lift:10.3,span:30,bounds:[-757,4074.5,-732.75,4093.5]}
];
export function replaceFootprints(tile,s){
 const reach=(tile.kind==='l'?2000:500)+100;
 for(const site of sites){
  const u=tile.cx-site.x,v=tile.cz-site.z;
  if(Math.abs(u)>reach||Math.abs(v)>reach)continue;
  const c=Math.cos(rad(site.yaw)),sn=Math.sin(rad(site.yaw)),{p,i,info:I}=s;
  const inside=k=>{
   const x=u+p[4*k]/16,z=v+p[4*k+2]/16;
   return Math.abs(x*c-z*sn)<site.w/2+.24&&Math.abs(x*sn+z*c)<site.d/2+.24;
  };
  let n=0;
  for(let k=0;k<i.length;k+=3){
   if(inside(i[k])&&inside(i[k+1])&&inside(i[k+2]))continue;
   i[n++]=i[k];i[n++]=i[k+1];i[n++]=i[k+2];
  }
  s.i=i.subarray(0,n);
  if(!I)continue;
  n=0;
  for(let k=0;k<I.length;k+=7){
   const box=[tile.cx+I[k]/4,tile.cz-I[k+3]/4,tile.cx+I[k+2]/4,tile.cz-I[k+1]/4];
   if(box.every((x,j)=>Math.abs(x-site.bounds[j])<.28))continue;
   if(k!==n)I.copyWithin(n,k,k+7);
   n+=7;
  }
  s.info=I.subarray(0,n);
 }
}
export function landmarks(en){
 en.city.onBuildingTile=replaceFootprints;
 const group=new Group(),white=new Color('white'),caster=new Raycaster(),objects=[];
 en.scene.add(group);
 function put(a,low){
  const geo=a.model(low),g=geo.getAttribute('glow');
  for(let i=0;i<g.count;i++)if(!g.getX(i))g.setX(i,a.id==='port'?9:8);
  const batch=new Batch(geo,false,group,obj=>en.casters.push(obj),1);
  batch.add(new Matrix4().makeRotationY(rad(a.yaw)).setPosition(a.x,a.y,a.z),white,.5,0);
  batch.flush();
  const mesh=batch.mesh;
  mesh.computeBoundingSphere();mesh.frustumCulled=true;mesh.userData.id=a.id;
  objects.push(mesh);return mesh;
 }
 const tiers=sites.map(a=>({a,low:put(a,true)}));
 en.onFrame.push(()=>{
  const eye=en.rig.cam.position;
  for(const entry of tiers){
   const {a,low}=entry;
   const near=eye.distanceToSquared(low.boundingSphere.center)<Math.max(380,a.span*10)**2;
   const show=near&&en.frustum.intersectsSphere(low.boundingSphere);
   if(show&&!entry.high)entry.high=put(a,false);
   if(entry.high)entry.high.visible=show;
   low.visible=!show;
  }
 });
 const base=en.rig.focusHeight;
 en.rig.focusHeight=p=>{
  for(const a of sites){
   const r=Math.hypot(p.x-a.x,p.z-a.z),limit=Math.max(9,a.span*.32);
   if(r<limit){
    const f=Math.min(1,1.3*(1-r/limit));
    return (base?.(p)??en.city.height(p.x,p.z))*(1-f)+(a.y+a.lift)*f;
   }
  }
  return base?.(p);
 };
 return ray=>{
  caster.ray.copy(ray);
  return caster.intersectObjects(objects.filter(o=>o.visible),false)[0];
 };
}
