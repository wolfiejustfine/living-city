import {Color,Group,Matrix4,Sphere,Vector3} from 'three';
import {Batch,MODELS} from '../../../web/src/live/models.ts';
import {U} from '../../../web/src/engine/env.ts';
import {inland} from '../../../web/src/engine/water.ts';

import {groups,ground,footfall,fitPaths} from '../people/paths.js';
import {figures} from '../people/figures.js';
import {demand,ribbons,traffic} from './paths.js';
import {pose,train,rails,season,avenue,motor,sailing} from './profile.js';
import {seaLine} from './sea.js';
import {passengerVessel} from './passenger.js';
import {vehicle} from './vehicle.js';

export const scenes={
 launch:['boats',147,19,17,21], harbour:['boats',130,201,18,18],
 island:['walkers',38,35,18,5], quay:['walkers',42,64,22,5],
 bike:['bikes',44,202,18,6], avenue:['cars',90,20,22,10], station:['trains',340,40,25,90]
};
const key=(x,z)=>Math.floor(x/1000)+'_'+Math.floor(-z/1000);
const colors='edece6 b9c4cb 2c3742 c84c39 fffdf9 728593 437188 454543 e6bd56 a8adb0'.split(' ').map(c=>new Color('#'+c));
const ochre=new Color('#ffab25'),red=new Color('#da3026'),blue=new Color('#1988b3');
export function motion(en,lights,reduced,changed){
 const {rig,city}=en,group=new Group(),models=[],roads=new Map(),heights=new Map(),ready=new Set();
 const state={boats:true,cars:true,trains:true,walkers:true,bikes:true};
 const sphere=new Sphere(),aim=new Vector3(),rot=new Matrix4(),pitch=new Matrix4();
 const batch=(geo,n)=>{const b=new Batch(geo,false,group,o=>en.casters.push(o),n);models.push(b);return b};
 const car=batch(vehicle(false),512),van=batch(vehicle(true),96);
 const loco=batch(MODELS.loco.geo,2),coach=batch(MODELS.coach.geo,4);
 const fleet=[batch(passengerVessel(),3),batch(passengerVessel(true),1)];
 const boats=[seaLine('launch'),seaLine('harbour')];
 const inspect=new URL(location.href).searchParams.has('inspect');
 const streams=groups(),ped=figures(en),walkTiles=new Set();
 en.scene.add(group);
 for(const g of streams){
  g.key=g.bike?'bikes':'walkers';g.distance=0;
  for(let i=0;i<g.route.length;i+=1){const p=g.route.at(i);walkTiles.add(key(p.x,p.z))}
 }
 city.onGroundTile=(tile,s)=>{
  const strips=ribbons(tile,s);
  for(const path of strips){
   const pts=path.points,[x,y,z]=pts[pts.length>>1];
   let radius=0;
   for(const [u,v,w] of pts)radius=Math.max(radius,(u-x)**2+(v-y)**2+(w-z)**2);
   path.bounds=[x,y,z,Math.sqrt(radius)+path.width+5];
  }
  roads.set(tile,strips);
  const k=tile.tx+'_'+tile.ty;
  if(walkTiles.has(k)){
   const h=ground(tile,s);
   fitPaths(tile,s,h);heights.set(k,h);
  }
 };
 const height=(x,z)=>ready.has(key(x,z))?heights.get(key(x,z))?.(x,z):undefined;
 const visible=(x,y,z,r)=>{sphere.center.set(x,y,z);sphere.radius=r;return en.frustum.intersectsSphere(sphere)};
 // Keep animated road textures in sync with pause, independently of water or sky.
 const clock={value:0};
 for(const name of ['overlay','structure','farov']){
  const m=city.mats[name];m.uniforms.uMotionTime=clock;
  m.fragmentShader='uniform float uMotionTime;\n'+m.fragmentShader.replaceAll('uTime*spd','uMotionTime*spd');
 }
 const times={launch:0,harbour:0,avenue:0,station:0};
 let active='',waiting=false,paused=reduced.matches;
 const follow=()=>aim;
 function stop(){
  if(!active)return;
  if(waiting)rig.snap({...rig.pose});
  if(rig.follow===follow)rig.follow=null;
  active='';waiting=false;changed();
 }
 rig.onUser=()=>{if(waiting)stop()};
 rig.onFollowLost=stop;
 const baseHeight=rig.focusHeight;
 rig.focusHeight=p=>active&&Math.hypot(p.x-aim.x,p.z-aim.z)<30?aim.y:baseHeight?.(p);
 const sail=(i,j=0)=>boats[i].at(times[i?'harbour':'launch']*(i?3.9:5.6)+j*boats[i].length/(i?1:3));
 function view(id){
  stop();
  active=id;waiting=true;
  // A deliberate pause survives route changes.
  let [layer,dist,az,tilt,width]=scenes[id];state[layer]=true;
  if(Object.hasOwn(times,id))times[id]=0;
  if(layer==='boats'){
   const p=sail(id==='harbour'?1:0);aim.set(p.x,1.3,p.z);
  }else if(layer==='cars'){
   const p=motor(0);
   aim.set(p.x,p.y+1,p.z);
  }else if(layer==='trains'){
   const p=pose(rails,train(0)-57);aim.set(p.x,p.y+2,p.z);
  }else{
   const g=streams.find(item=>item.id===id);
   g.distance=({island:65,quay:95,bike:110}[id])-g.slots[0].offset;
   const p=g.route.at(g.distance+g.slots[0].offset);aim.set(p.x,(height(p.x,p.z)??city.height(p.x,p.z))+1,p.z);
  }
  return {x:aim.x,z:aim.z,dist:Math.max(dist,width/(.35*Math.max(.28,innerWidth/innerHeight))),az,tilt};
 }
 function add(model,col,seed,p,lift=.09,dir=1){
  rot.makeRotationY(Math.atan2(-p.dx*dir,-p.dz*dir)).multiply(pitch.makeRotationX(Math.atan2((p.dy||0)*dir,Math.hypot(p.dx,p.dz)))).setPosition(p.x,p.y+lift,p.z);
  model.add(rot,col,seed,0);
 }
 function put(x,y,z,dx,dy,dz,seed){
  if(active==='avenue'&&Math.hypot(z-aim.z,x-aim.x)<12)return;
  if(car.n+van.n>=(en.quality==='mini'?360:950)||!visible(x,y,z,4))return;
  add(seed>.91?van:car,colors[Math.floor(seed*colors.length)],seed,{x,y,z,dx,dy,dz});
 }
 function avenueCar(){
  if(38+9*times.avenue>=avenue.at(-1)[3]-4){stop();return}
  const p=motor(times.avenue);
  aim.set(p.x,p.y+1,p.z);
  add(car,ochre,.2,p,.12);
 }
 function marine(winter){
  inland.uWakeCount.value=0;
  if(!state.boats)return;
  const count=sailing(U.uHour.value,winter);
  for(let i=0;i<2;i++)for(let j=0;j<(i?1:3);j++){
   const target=active===(i?'harbour':'launch')&&!j;
   if(!target&&(i?1:j?j+1:0)>=count)continue;
   const p=sail(i,j);
   if(target)aim.set(p.x,1.3,p.z);
   if(!visible(p.x,0,p.z,55)||en.mpp>7&&!target)continue;
   p.y=(i?0:.125)+.035*Math.sin(times[i?'harbour':'launch']*1.1+j);
   add(fleet[i],j?red:blue,.45,p,0);
   const r=7.6;
   inland.uWakes.value[inland.uWakeCount.value++].set(p.x-r*p.dx,p.z-r*p.dz,p.dx,p.dz);
  }
 }
 function railway(){
  const s=train(times.station);
  for(let i=0;i<6;i++){
   const p=pose(rails,s-(i===0?0:i===5?124:23+26*(i-1)),0,7);
   if(!i&&active==='station'){const c=pose(rails,s-57);aim.set(c.x,c.y+2,c.z)}
   if(ready.has(key(p.x,p.z))&&visible(p.x,p.y,p.z,15))add(i===0||i===5?loco:coach,red,.2,p,.09,i===5?-1:1);
  }
 }
 function crowd(step,day,winter){
  let count=0;
  for(const g of streams){
   const watch=g.id===active;
   if(!watch||!waiting)g.distance=(g.distance+step*g.speed)%g.route.length;
   if(!state[g.key]||en.mpp>.32&&!watch)continue;
   const density=footfall(U.uHour.value,day,g.bike,winter);
   for(const slot of g.slots){
    const target=watch&&slot===g.slots[0];
    if(!target&&(slot.threshold>density||count>=(en.quality==='mini'?65:135)))continue;
    const s=g.distance+slot.offset,p=g.route.at(s),y=height(p.x,p.z);
    if(target)aim.set(p.x,(y??city.height(p.x,p.z))+1,p.z);
    if(y===undefined||!visible(p.x,y+1,p.z,2))continue;
    const f=g.bike?.54:.27;
    const dy=(height(p.x+f*p.dx,p.z+f*p.dz)??y)-(height(p.x-f*p.dx,p.z-f*p.dz)??y);
    ped.draw(p,y+.065,Math.atan2(dy,2*f),g.bike,s,target?.055:slot.seed,slot.phase);count++;
   }
  }
  ped.flush();return count;
 }
 let last;
 en.onFrame.push((dt,now)=>{
  const step=paused||document.hidden?0:last===undefined?dt:Math.min(.18,Math.max(0,(now-last)*.001));last=now;
  const {winter,day}=season(lights.calendar()),density=demand(U.uHour.value,day)*(winter?.87:1);
  const detail=en.mpp<.72;
  U.uTraffic.value=density;U.uTrafficOn.value=state.cars&&!detail?1:0;
  clock.value+=step;
  ready.clear();
  for(const [tile,paths] of roads){
   if(tile.state!==2){roads.delete(tile);continue}
   if(!tile.objs[0]?.visible)continue;
   ready.add(tile.tx+'_'+tile.ty);
   if(detail&&state.cars&&visible(tile.cx,60,tile.cz,810))for(const path of paths)if(visible(...path.bounds))traffic(path,clock.value,density,put);
  }
  if(active&&!state[scenes[active][0]])stop();
  if(waiting&&Math.hypot(rig.pose.x-aim.x,rig.pose.z-aim.z)<1&&Math.abs(rig.pose.dist-rig.goal.dist)<.8&&
    (['boats','cars'].includes(scenes[active][0])||ready.has(key(aim.x,aim.z)))){
    waiting=false;rig.startFollow(follow);
  }
  for(const k in times)if(k!==active||!waiting)times[k]+=step;
  if(active==='avenue')avenueCar();
  if(state.trains)railway();
  marine(winter);const people=crowd(step,day,winter);
  if(inspect)Object.assign(document.body.dataset,{moving:String(!paused),following:String(!!rig.follow),aim:aim.toArray().join(','),
    time:clock.value,vehicles:car.n+van.n,ships:inland.uWakeCount.value,railcars:loco.n+coach.n,people});
  for(const b of models)b.flush();
 });
 reduced.addEventListener('change',()=>{paused=reduced.matches;changed()});
 return {state,view,stop,get active(){return active},get paused(){return paused},pause(){paused=!paused;changed()}};
}
