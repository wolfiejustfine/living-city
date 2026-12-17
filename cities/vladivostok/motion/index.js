import {Color,Group,Matrix4,Sphere,Vector3} from 'three';
import {Batch,MODELS} from '../../../web/src/live/models.ts';
import {U} from '../../../web/src/engine/env.ts';
import {inland} from '../../../web/src/engine/water.ts';
import {deckPath,crossings} from '../bridges.js';
import {groups,ground,footfall,fitPaths} from '../people/paths.js';
import {figures} from '../people/figures.js';
import {demand,measure,ribbons,traffic} from './paths.js';
import {pose,train,rails,season} from './profile.js';
import {seaLine} from './sea.js';
import {passengerVessel} from './passenger.js';
import {vehicle} from './vehicle.js';

export const scenes={
 ferry:['boats',317,320,13,44], container:['boats',781,336,11,115],
 golden:['cars',131,2,14,17], russky:['cars',150,49,15,17],
 station:['trains',360,310,40,40], quay:['walkers',47,118,20,7], island:['bikes',65,328,40,9]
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
 const fleet=['ferry','tug','container','tanker'].map(k=>batch(k==='ferry'?passengerVessel():MODELS[k].geo,2));
 const boats=[seaLine('ferry'),seaLine('container')];
 const decks=crossings.map(m=>({id:m.id,kind:32,width:m.id==='golden'?29:26,info:m.id==='golden'?6:4,points:measure(deckPath(m,city))}));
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
  const m=city.mats[name];m.uniforms.uVladTime=clock;
  m.fragmentShader='uniform float uVladTime;\n'+m.fragmentShader.replaceAll('uTime*spd','uVladTime*spd');
 }
 const times={ferry:0,container:0,golden:0,russky:0,station:0};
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
 const lead=(d)=>450+times[d.id]*15;
 const sail=(i,j=0)=>boats[i].at((i?-44:-177)+times[i?'container':'ferry']*(i?6.6:5.4)+j*boats[i].length/(i?3:2));
 function view(id){
  stop();
  active=id;waiting=true;paused=false;
  const [layer,dist,az,tilt,width]=scenes[id];state[layer]=true;
  times[id]=0;
  if(layer==='boats'){
   const p=sail(id==='container'?1:0);aim.set(p.x,id==='container'?7:3,p.z);
  }else if(layer==='cars'){
   const d=decks.find(d=>d.id===id),p=pose(d.points,lead(d),id==='golden'?2.35:3.3);
   aim.set(p.x,p.y+1,p.z);
  }else if(layer==='trains'){
   const p=pose(rails,train(0));aim.set(p.x,p.y+2,p.z);
  }else{
   const g=streams.find(item=>item.id===id);
   g.distance=(id==='quay'?98:290)-g.slots[0].offset;
   const p=g.route.at(g.distance+g.slots[0].offset);aim.set(p.x,(height(p.x,p.z)??city.height(p.x,p.z))+1,p.z);
  }
  return {x:aim.x,z:aim.z,dist:Math.max(dist,width/(.35*Math.max(.28,innerWidth/innerHeight))),az,tilt};
 }
 function add(model,col,seed,p,lift=.09,dir=1){
  rot.makeRotationY(Math.atan2(-p.dx*dir,-p.dz*dir)).multiply(pitch.makeRotationX(Math.atan2((p.dy||0)*dir,Math.hypot(p.dx,p.dz)))).setPosition(p.x,p.y+lift,p.z);
  model.add(rot,col,seed,0);
 }
 function put(x,y,z,dx,dy,dz,seed){
  if(car.n+van.n>=(en.quality==='mini'?360:950)||!visible(x,y,z,4))return;
  add(seed>.91?van:car,colors[Math.floor(seed*colors.length)],seed,{x,y,z,dx,dy,dz});
 }
 function bridge(d,density){
  const golden=d.id==='golden',s=lead(d),lane=golden?2.35:3.3,end=d.points.at(-1)[3];
  if(s>end-4&&active===d.id)stop();
  // The return carriageway uses the same sampling code as ordinary streets.
  traffic(d,times[d.id],Math.max(.19,density),(x,y,z,dx,dy,dz,seed)=>{
   const m=crossings[golden?0:1];
   if(dx*m.ux+dz*m.uz>0)return;
   put(x,y+.12,z,dx,dy,dz,seed)
  });
  for(let i=0;i<(golden?3:2);i++){
   const pos=s*(1-.085*i)+i*21;
   for(let j=Math.ceil((4-pos)/43);pos+j*43<end-4;j++){
    const hero=!i&&!j,seed=((j*19+53*i)%79+79)%79/79;
    if(!hero&&seed>density)continue;
    const p=pose(d.points,pos+j*43,lane*(1+i*2));
    if(hero&&active===d.id)aim.set(p.x,p.y+1,p.z);
    if(visible(p.x,p.y,p.z,5))add(car,hero?ochre:colors[Math.floor(seed*10)],seed,p,.21);
   }
  }
 }
 function marine(){
  inland.uWakeCount.value=0;
  if(!state.boats)return;
  for(let i=0;i<2;i++)for(let j=0;j<(i?3:2);j++){
   const p=sail(i,j),target=active===(i?'container':'ferry')&&!j;
   if(target)aim.set(p.x,i?7:3,p.z);
   if(!visible(p.x,0,p.z,150)||en.mpp>7&&!target)continue;
   p.y=.09*Math.sin(times[i?'container':'ferry']*1.1+j);
   add(fleet[i*2+(j%2)],j?red:blue,.45,p,0);
   const r=i?48:j?13:17;
   inland.uWakes.value[inland.uWakeCount.value++].set(p.x-r*p.dx,p.z-r*p.dz,p.dx,p.dz);
  }
 }
 function railway(){
  const s=train(times.station);
  for(let i=0;i<6;i++){
   const p=pose(rails,s-(i===0?0:i===5?124:23+26*(i-1)),0,7);
   if(!i&&active==='station')aim.set(p.x,p.y+2,p.z);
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
  ped.flush();
 }
 let last;
 en.onFrame.push((dt,now)=>{
  const step=paused?0:last===undefined?dt:Math.min(.18,(now-last)*.001);last=now;
  const {winter,day}=season(lights.calendar()),density=demand(U.uHour.value,day)*(winter?.87:1);
  const detail=en.mpp<.72;
  U.uTraffic.value=density;U.uTrafficOn.value=state.cars&&!detail?1:0;
  clock.value+=step;
  ready.clear();
  for(const [tile,paths] of roads){
   if(tile.state!==2){roads.delete(tile);continue}
   if(!tile.objs[0]?.visible)continue;
   ready.add(tile.tx+'_'+tile.ty);
   if(detail&&state.cars&&visible(tile.cx,60,tile.cz,745))for(const path of paths)if(visible(...path.bounds))traffic(path,clock.value,density,put);
  }
  if(active&&!state[scenes[active][0]])stop();
  if(waiting&&Math.hypot(rig.pose.x-aim.x,rig.pose.z-aim.z)<1&&Math.abs(rig.pose.dist-rig.goal.dist)<.8&&
    (['boats','cars'].includes(scenes[active][0])||ready.has(key(aim.x,aim.z)))){
    waiting=false;rig.startFollow(follow);
  }
  for(const k in times)if(k!==active||!waiting)times[k]+=step;
  if(state.cars&&(en.mpp<4||scenes[active]?.[0]==='cars'))for(const d of decks)bridge(d,density);
  if(state.trains)railway();
  marine();crowd(step,day,winter);
  for(const b of models)b.flush();
 });
 reduced.addEventListener('change',()=>{paused=reduced.matches;changed()});
 return {state,view,stop,get active(){return active},get paused(){return paused},pause(){paused=!paused;changed()}};
}
