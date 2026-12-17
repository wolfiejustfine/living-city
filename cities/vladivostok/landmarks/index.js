import {Color,Group,Matrix4,Raycaster} from 'three';
import {Batch} from '../../../web/src/live/models.ts';
import {station,terminal,theatre,submarine,arch} from './models.js';
import {rad} from './kit.js';

// OSM minimum rotated rectangles in the city frame. y is a local model datum,
// lift is the camera target above it. Bounds are for the unrotated pick index.
export const sites=[
 {id:'station',model:station,x:-2727.3,z:-1246.58,y:12.15,yaw:-106.04,w:91.24,d:41.83,lift:7.6,span:100,bounds:[-2749,-1289.25,-2694.5,-1197]},
 {id:'terminal',model:terminal,x:-2612.25,z:-1265.1,y:7.8,yaw:66.45,w:162.75,d:54.22,lift:12,span:176,bounds:[-2669.5,-1349.5,-2556.25,-1179.75]},
 {id:'stage',model:theatre,x:-1358.63,z:-78.27,y:67,yaw:-36,w:117.57,d:64.84,lift:13,span:145,bounds:[-1419.25,-132,-1294,-19.25]},
 {id:'s56',model:submarine,x:-1936.12,z:-1485.65,y:8.6,yaw:-18.44,w:82.93,d:7.31,lift:6,span:79,bounds:[-1975.25,-1499.25,-1896.75,-1472.5]},
 {id:'arch',model:arch,x:-1837.45,z:-1546.10,y:20.55,yaw:-10.89,w:8.07,d:8.47,lift:7.9,span:16,bounds:[-1842.25,-1551,-1832.75,-1541.25]}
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
  for(let i=0;i<g.count;i++)if(!g.getX(i))g.setX(i,a.id==='terminal'||a.id==='stage'?9:8);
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
