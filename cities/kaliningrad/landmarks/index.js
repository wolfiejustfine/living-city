import {Color,Group,Matrix4,Raycaster} from 'three';
import {Batch} from '../../../web/src/live/models.ts';
import {Kit} from './kit.js';
import {exchange,lighthouse,houses} from './waterfront.js';
import {honey,liftBridge,shed,freight,yards} from './industrial.js';
import sites from './sites.json' with {type:'json'};
import cranes from '../cranes.json' with {type:'json'};

// Local longitudinal axis points east and slightly south. Heights are illustrative.
export function cathedral(){
 const b=new Kit(),wall='#b55a42',rib='#cb7752',trim='#ebc693',tile='#813c31',roof='#516562',dark='#293d49';
 function section(x,len,w,h,r,colour,num){
   b.box(x,-2,0,len,h+2,w,wall);
   b.box(x,h-.6,0,len+.5,.8,w+.55,trim);
   b.box(x,h,0,len+.7,r,w+1,colour,{tz:w/2+.48});
   for(const side of [-1,1]){
    const z=side*w/2;
    for(let i=0;i<num;i++){
     const u=x-len/2+len*(i+.5)/num;
     b.box(u,3,z,3.1,h-6,.32,trim);
     b.box(u,3.4,z,2.65,h-6.55,.47,dark,{glow:1});
     b.box(u,h-3.15,z,2.65,2,.47,dark,{tx:1.31,glow:1});
     b.box(u,3,z,.19,h-5,.55,rib);
     b.box(u-len/(2*num),0,z,1.3,h-.7,2.4,rib,{tz:.9});
    }
   }
 }
 section(-9.5,46,29,15.5,15,roof,7);
 section(33,40,18,14.7,12.4,roof,7);
 b.box(-37,0,0,10,24,27,wall);
 b.box(-37,24,0,10,9,13,tile,{tz:6.48});
 for(const z of [-9.1,9.1]){
   const h=z>0?30:24;
   b.box(-37.3,-1,z,10,h+1,9.5,wall);
   for(const y of [6,14,h-1])b.box(-37.3,y,z,10.45,.5,10,trim);
   for(let i=-1;i<=1;i++){
    b.box(-42.35,16,z+i*2.35,.2,6,1.35,dark);
    b.box(-37.3+i*2.4,16,z+Math.sign(z)*4.79,1.3,6,.22,dark);
   }
   if(z>0){
    b.box(-37.3,h,z,10.4,18,10.4,roof,{tx:5.1,tz:5.1});
    b.box(-37.3,47.5,z,.24,3.25,.24,'#edc460');
    b.box(-37.3,49.4,z,1.9,.27,.25,'#edc460');
    b.box(-42.4,24,z,.22,3.5,3.5,'#f3d9aa',{glow:7});
    b.box(-42.54,25.6,z,.13,1.3,.14,dark);
    b.box(-42.54,25.6,z+.5,.13,.14,1.05,dark);
   }else b.box(-37.3,h,z,10.6,6.6,10.4,tile,{tx:5.28,tz:5.19});
 }
 b.box(-42.2,0,0,.7,6,4,dark);b.box(-42.2,6,0,.7,3,4,dark,{tz:1.98});
 for(let i=-2;i<=2;i++)b.box(-42.15,11,i*1.6,.37,11,1,trim);
 b.lathe(8,0,[[28,1.7],[33,1.7],[33.5,2],[40,.03]],roof,8);
 return b.build();
}
export function crane(){
 const b=new Kit(),steel='#426a77',paint='#e59038',wire='#293a46';
 for(const z of [-3,3]){
  for(const s of [-1,1])b.beam(4*s,-1,s*2,9,z,1.2,1.1,steel);
  b.beam(-2,12,2,23,z,.78,.85,paint);
  b.beam(2,23,22,34,z,.73,.75,paint);
  b.beam(22,34,32,28,z,.68,.65,paint);
  b.beam(-6,13,22,34,z,.22,.21,wire);
  b.beam(5,13,22,34,z,.48,.42,paint);
 }
 b.box(0,8,0,9,2,8,steel);
 b.box(-2,10,0,12,4,6,paint);b.box(3,12,0,4,3,4,steel);b.box(3.2,13,0,4.1,.81,4.1,'#c7e9f9',{glow:7});
 b.box(32,27.7,0,1.3,.78,6.8,paint);b.box(32,17,0,.16,11,.16,wire);
 return b.build();
}
export function landmarks(en){
 const group=new Group(),caster=new Raycaster();
 en.scene.add(group);
 function add(geo,positions,id){
   const attr=geo.getAttribute('glow');
   for(let i=0;i<attr.count;i++)if(!attr.getX(i))attr.setX(i,['port','double'].includes(id)?9:8);
   const model=new Batch(geo,false,group,obj=>en.casters.push(obj),positions.length);
   for(const [x,z,r] of positions)model.add(new Matrix4().makeRotationY(r).setPosition(x,(id==="honey"||id==="double")?0:en.city.height(x,z),z),new Color('white'),.5,0);
   model.flush();model.mesh.computeBoundingSphere();model.mesh.frustumCulled=true;model.mesh.userData.site=id;
 }
 add(cathedral(),[sites.cathedral],'cathedral');
 add(crane(),cranes,'port');
 add(exchange(),[sites.exchange],'exchange');
 add(lighthouse(),[sites.lighthouse],'lighthouse');
 for(const k of ['north','gable','terminal','skipper','hotel'])add(houses(k),[sites[k]],k==='hotel'?'hotel':'fish');
 add(honey(),[[1017.27,24.72,-.106]],'honey');
 add(liftBridge(),[[-547.25,32,-1.239]],'double');
 add(shed(false),[sites.shed],'port');
 add(shed(true),[sites.cold],'port');
 add(freight(),yards,'port');

 en.rig.focusHeight=p=>{
   for(const [x,z,h,reach] of [[596.6,97.4,11,45],[1073,100.52,13,22],[-547,32,18,59],[1092,214,10,57],[1131,308,12,52],[1017,25,3,14]]){
     const dist=Math.hypot(p.x-x,p.z-z);
     if(dist<reach)return en.city.height(x,z)+h*Math.min(1,(reach-dist)/(.52*reach));
   }
   const d=Math.hypot(p.x-907,p.z+48);
   if(d<70)return en.city.height(907,-48)+15*Math.min(1,(70-d)/29);
 };
 return ray=>{
   caster.ray.copy(ray);const hit=caster.intersectObjects(group.children,false)[0];
   if(hit)return {...hit,site:hit.object.userData.site};
 };
}
