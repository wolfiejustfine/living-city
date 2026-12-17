import {B,Batch} from '../../web/src/live/models.ts';
import {Color,Group,Matrix4,Raycaster,Vector3} from 'three';
// Horizontal axes fitted to the midlines of the paired OSM carriageways.
// All distances in metres. Heights, approaches and cable spacing are visual approximations.
export const crossings=[
 {id:'golden',x:-1520,z:-1019,ux:.0158,uz:-.999875,span:737,top:226,deck:66,width:30,
 south:[[-1534,-225],[-1531,-302]],north:[[-1510,-1665],[-1503,-1708],[-1494,-1730],[-1483,-1748],[-1464,-1769],[-1442,-1790],[-1378,-1833]]},
 {id:'russky',x:-581,z:4078,ux:.744,uz:-.66817,span:1104,top:324,deck:75,width:27,
 south:[[-1365,4782]],north:[[176,3399],[209,3372],[246,3347],[297,3320],[356,3297],[399,3284],[437,3277],[487,3272],[520,3273],[618,3281],[695,3289],[792,3299]]}
];
function beam(b,a,d,w,h,color,glow=0){
 const A=new Vector3(...a),D=new Vector3(...d),v=D.clone().sub(A).normalize();
 const r=new Vector3(-v.z,0,v.x);if(!r.lengthSq())r.set(1,0,0);r.normalize();
 const u=r.clone().cross(v).normalize(),c=new Color(color).toArray();
 const ring=p=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>p.clone().addScaledVector(r,i*w/2).addScaledVector(u,j*h/2).toArray());
 const aa=ring(A),dd=ring(D);
 for(let i=0;i<4;i++){const j=(i+1)%4;b.quad(aa[i],aa[j],dd[j],dd[i],c,0,glow)}
 b.quad(...aa.slice().reverse(),c,0,glow);b.quad(...dd,c,0,glow)
}
export function deckPath(m,city){
 const {x,z,ux,uz,span,deck}=m,half=span/2;
 const point=(s,y)=>[x+ux*s,y,z+uz*s];
 const south=m.south.map(([u,v])=>[u,0,v]),north=m.north.map(([u,v])=>[u,0,v]);
 function slope(a){
   const end=a.at(-1),d=city.height(end[0],end[2])+.5;
   let run=0,steps=[0];
   for(let i=1;i<a.length;i++){run+=Math.hypot(a[i][0]-a[i-1][0],a[i][2]-a[i-1][2]);steps.push(run)}
   a.forEach((v,i)=>v[1]=deck+(d-deck)*steps[i]/run);return a;
 }
 return [...slope([point(-half,deck),...south.reverse()]).reverse(),...slope([point(half,deck),...north])];
}
function model(m,city){
 const {x,z,ux,uz,span,top,deck,width}=m,b=new B(),rus=m.id==='russky',half=span/2;
 const point=(s,y,r=0)=>[x+ux*s-uz*r,y,z+uz*s+ux*r];
 const concrete='#e1e1da',edge='#edf1ea',beamColor='#b8c2c7';
 const path=deckPath(m,city);
 function lift(p,dy){return [p[0],p[1]+dy,p[2]]}
 for(let i=1;i<path.length;i++){
   const a=path[i-1],d=path[i],l=Math.hypot(d[0]-a[0],d[2]-a[2]),n=[(a[2]-d[2])/l,(d[0]-a[0])/l];
   const offset=(p,r,dy)=>[p[0]+n[0]*r,p[1]+dy,p[2]+n[1]*r];
   beam(b,lift(a,-2.3),lift(d,-2.3),width,4.6,beamColor);
   beam(b,lift(a,-.08),lift(d,-.08),width-2,.35,'#535f66');
   for(const s of [-1,0,1])beam(b,offset(a,s*(width/2-.65),.56),offset(d,s*(width/2-.65),.56),1.2,1.4,edge,s?7:0);
   for(const s of (rus?[-1,1]:[-2,-1,1,2]))for(let q=0;q<l-5;q+=14){
     const at=f=>offset(a.map((e,j)=>e+(d[j]-e)*f/l),s*(rus?6.6:4.7),.135);
     beam(b,at(q),at(q+5),.26,.04,edge)
   }
   if(l<span-2){
     const count=Math.ceil(l/94);
     for(let j=1;j<=count;j++){
       if(j===count&&(i===path.length-1||i===m.south.length))continue;
       if(j===count&&l<45&&i%2)continue;
       const p=a.map((e,k)=>e+(d[k]-e)*j/count);
       for(const s of [-1,1])beam(b,offset(p,s*7,-4),offset(p,s*7,-p[1]-1),4.8,5.4,'#b3baba');
     }
   }
 }
 for(const side of [-1,1]){
   const s=side*half;
   b.box(...point(s,-2),rus?66:44,9,rus?66:44,'#adb4b5');
   beam(b,point(s,deck-9,-22),point(s,deck-9,22),13,10,concrete);
   for(const sign of [-1,1]){
     const foot=rus?36:9,tip=rus?3:40;
     beam(b,point(s,5,sign*foot),point(s,top,sign*tip),rus?11:9,rus?13:10,concrete,rus?9:8);
     const count=rus?21:24;
     for(let j=0;j<count;j++){
       const t=j/(count-1),y=deck+(top-deck)*(.45+.51*t),a=point(s,y,sign*(foot+(tip-foot)*(y-5)/(top-5)));
       const color=rus?['#db6654','#5c91c5','#f6f5ee'][Math.min(2,Math.floor(t*3))]:'#f9f8ef';
       for(const dir of [-1,1]){
         const len=(dir===side?(rus?388:278):half-12)*(.19+.81*t);
         const end=point(s+dir*len,deck,sign*(width/2-.6));
         if(dir===side){
           const anchor=side<0?path[0]:path.at(-1);
           const distance=Math.hypot(anchor[0]-x,anchor[2]-z)-half;
           end[1]+=(anchor[1]-deck)*len/distance;
         }
         beam(b,a,end,rus?1.18:.95,rus?1.18:.95,color,rus?9:8);
       }
     }
   }
 }
 return b.build();
}
export function bridges(engine){
 const group=new Group(),meshes=[];engine.scene.add(group);
 for(const m of crossings){
   const batch=new Batch(model(m,engine.city),false,group,o=>engine.casters.push(o),1);
   batch.add(new Matrix4(),new Color('white'),.5,0);batch.flush();
   batch.mesh.computeBoundingSphere();batch.mesh.frustumCulled=true;batch.mesh.userData.id=m.id;meshes.push(batch.mesh);
 }
 engine.rig.focusHeight=p=>{
   for(const m of crossings){
     const dist=Math.hypot(p.x-m.x,p.z-m.z);
     if(dist<350){const f=Math.min(1,(350-dist)/190);return engine.city.height(p.x,p.z)*(1-f)+(m.deck+17)*f}
   }
 };
 const caster=new Raycaster();
 return ray=>{caster.ray.copy(ray);return caster.intersectObjects(meshes,false)[0]?.object.userData.id};
}
