import {people} from '../people/index.js';
import {grade,railPoint} from "../landmarks/bridge.js";
import {Color, Group, Matrix4, Sphere} from 'three';
import {B,Batch,MODELS} from '../../../web/src/live/models.ts';
import {U} from '../../../web/src/engine/env.ts';
import {demand,measure,nearest,passengerDistance,ribbons,sample,traffic} from './paths.js';
import rails from './rails.json';

const views={
  bridge:{x:-5108,z:-6266,dist:590,az:213,tilt:15},
  station:{x:221,z:-1880,dist:525,az:218,tilt:29},
  street:{x:-495,z:451,dist:340,az:36,tilt:33}
};

function vehicle(van){
  const b=new B(), len=van?5.7:4.4, glass='#293b4d';
  b.box(0,.1,0,1.66,.35,len-.5,'#27282a')
   .box(0,.31,0,1.86,.59,len,'#fff',{tint:1,tx:.05,tz:.12})
   .box(0,.9,.09,1.77,van?1.09:.6,van?5.22:2.99,glass,{tx:.16,tz:van?.26:.85,dz:.12})
   .box(0,van?1.99:1.5,.21,1.61,.12,van?4.96:2.14,'#fff',{tint:1});
  if(van)b.box(0,.88,1.13,1.83,1.19,3.32,'#fff',{tint:1});
  for(const s of [-1,1]){
    for(const z of [-1,1])b.box(.86*s,0,z*(len/2-.87),.21,.56,.63,'#181e26');
    b.box(.63*s,.56,-len/2,.41,.19,.09,'#fff',{glow:2})
     .box(.69*s,.54,len/2,.37,.24,.1,'#d33928',{glow:3});
  }
  return b.build();
}

function cargo(){
  const b=new B().box(0,.83,0,2.95,.49,13.7,'#4e5152')
    .box(0,1.32,0,2.53,2.74,12.41,'#fff',{tint:1});
  for(const s of [-1,1])b.box(0,.08,s*4.86,2.46,.75,2.29,'#303335');
  for(let i=-6;i<=6;i++)b.box(0,1.34,i,2.6,2.77,.16,'#eee',{tint:.9});
  return b.build();
}

const palette=list=>list.split(' ').map(hex=>new Color('#'+hex));
const paints=palette('edece6 b9c4cb 2c3742 c84c39 fffdf9 728593 437188 454543 e6bd56 a8adb0');
const freight=palette('c44e33 3e7381 b55736 486488 b29762 618b75 994230');
const red=new Color('#de4032');

export function motion(en,river){
  const state={cars:true,trains:true,walkers:true,bikes:true};
  const crowd=people(en,state);
  const group=new Group(), roads=new Map(), ready=new Set();
  en.scene.add(group);
  en.city.onGroundTile=(tile,s)=>{
    grade(tile,s);
    roads.set(tile,ribbons(tile,s));
    river?.tile(tile,s);
    crowd.tile(tile,s);
  };
  const batch=(geo,cap)=>new Batch(geo,false,group,o=>en.casters.push(o),cap);
  const car=batch(vehicle(false),1024),van=batch(vehicle(true),256);
  const engine=batch(MODELS.loco.geo,32),coach=batch(MODELS.coach.geo,96),box=batch(cargo(),160);
  const matrix=new Matrix4(),pitch=new Matrix4(),bounds=new Sphere();
  function visible(x,y,z,r){
    bounds.center.set(x,y,z);bounds.radius=r;
    return en.frustum.intersectsSphere(bounds);
  }
  function place(model,color,seed,x,y,z,dx,dy,dz){
    matrix.makeRotationY(Math.atan2(-dx,-dz))
      .multiply(pitch.makeRotationX(Math.atan2(dy,Math.hypot(dx,dz))))
      .setPosition(x,y+.09,z);
    model.add(matrix,color,seed,0);
  }
  function put(x,y,z,dx,dy,dz,seed){
    if(!visible(x,y,z,4)||car.n+van.n>=1000)return;
    place(seed>.915?van:car,paints[Math.floor(seed*paints.length)],seed,x,y,z,dx,dy,dz);
  }

  const [out,back]=rails.map(path=>measure(path.map(railPoint)));
  const station=nearest(out,views.station.x,views.station.z)+86;
  const bridge=p=>nearest(p,views.bridge.x,views.bridge.z);
  // Pick a departure epoch for each demonstration. The viewer can replay it.
  let passengerTime,freightHead,waiting;
  function reset(view){
    passengerTime=view==='station'?-16:(bridge(out)-80-station)/16-10;
    freightHead=bridge(back)+78;
  }
  reset('bridge');
  function consist(path,head,dir){
    const passenger=dir===1, length=passenger?26:14.5;
    if(head< -280||head>path.at(-1)[3]+280)return;
    for(let i=0;i<=(passenger?8:17);i++){
      const s=head-dir*(i===0?0:9.75+(i-.5)*length);
      const p=sample(path,s);
      // The only long gaps in these paths are the twin tunnel portals.
      if(!p||p[3]>100||!visible(p[0],p[1],p[2],14))continue;
      if(!ready.has(Math.floor(p[0]/1000)+'_'+Math.floor(-p[2]/1000)))continue;
      const a=sample(path,s-dir*6),b=sample(path,s+dir*6);
      if(!a||!b)continue;
      place(!i?engine:passenger?coach:box,passenger||!i?red:freight[i%freight.length],
        i/19,p[0],p[1],p[2],b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    }
  }

  let time=0,last;
  en.onFrame.push((dt,now)=>{
    const step=last===undefined?dt:Math.min(.4,(now-last)/1000);
    last=now;
    time+=step;
    const day=new Date(Date.now()+10*3600000).getUTCDay();
    crowd.update(Math.min(.1,step),day,river?.ice>0);
    const density=demand(U.uHour.value,day);
    const detail=en.mpp<.72;
    U.uTraffic.value=density;
    U.uTrafficOn.value=state.cars&&!detail?1:0;
    ready.clear();
    for(const [tile,paths] of roads){
      if(tile.state!==2){roads.delete(tile);continue;}
      if(!tile.objs[0]?.visible)continue;
      ready.add(tile.tx+'_'+tile.ty);
      if(!state.cars||!detail||!visible(tile.cx,60,tile.cz,745))continue;
      for(const path of paths)traffic(path,time,density,put);
    }
    // Let the demonstration begin once its track is drawn, even on slow links.
    if(waiting){
      const {x,z}=waiting;
      if(Math.hypot(en.rig.pose.x-x,en.rig.pose.z-z)<30&&
          ready.has(Math.floor(x/1000)+'_'+Math.floor(-z/1000)))waiting=null;
      else if(Math.hypot(en.rig.goal.x-x,en.rig.goal.z-z)>50)waiting=null;
    }
    if(!waiting){
      passengerTime+=step;
      freightHead-=12*step;
    }
    if(state.trains&&en.mpp<2.6){
      const epoch=passengerTime%190;
      for(let t=epoch-1140;t<1140;t+=190)consist(out,station+passengerDistance(t),1);
      for(let s=freightHead%3100-3100;s<back.at(-1)[3]+280;s+=3100)consist(back,s,-1);
    }
    for(const model of [car,van,engine,coach,box])model.flush();
  });
  return {state,crowd,view(name){
    waiting=name==='street'?null:views[name];
    if(waiting)reset(name);
    return views[name];
  }};
}
