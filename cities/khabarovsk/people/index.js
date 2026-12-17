import {Sphere,Vector3} from 'three';
import {U} from '../../../web/src/engine/env.ts';
import {groups,ground,footfall,fitPaths} from './paths.js';
import {figures} from './figures.js';

export const walks={
  stroll:{id:'amur',x:-1490,z:845,az:327,tilt:21,dist:68,caption:'У Амурского утёса'},
  cycle:{id:'amur',x:-1744,z:464,az:69,tilt:25,dist:62,bike:true,caption:'На велосипеде вдоль Амура'},
  park:{id:'dynamo',x:568,z:-301,az:9,tilt:31,dist:72,caption:'Прогулка в парке «Динамо»'}
};

export function people(en,state){
  const streams=groups(),model=figures(en),tiles=new Map();
  const aim=new Vector3(),sphere=new Sphere(),rig=en.rig;
  let tour=null,started=false;
  function tile(t,s){
    if(!['-2_-2','-2_-1','-2_0','0_-1','0_0'].includes(t.tx+'_'+t.ty))return;
    const height=ground(t,s);
    fitPaths(t,s,height);
    tiles.set(t.tx+'_'+t.ty,{tile:t,height});
  }
  function height(x,z){
    const t=tiles.get(Math.floor(x/1000)+'_'+Math.floor(-z/1000));
    if(t?.tile.state===2&&t.tile.objs[0]?.visible)return t.height(x,z);
  }
  const follow=()=>aim;
  // A drag or a cancelled flight must not start following someone later.
  rig.onUser=()=>{if(tour&&!started)stop();};
  function stop(){
    if(rig.follow===follow)rig.follow=null;
    tour=null;started=false;
  }
  for(const g of streams){
    g.distance=0;
    const points=Array.from({length:Math.ceil(g.route.length/25)},(_,i)=>g.route.at(i*25));
    const xs=points.map(p=>p.x),zs=points.map(p=>p.z);
    g.minX=Math.min(...xs)-30;g.maxX=Math.max(...xs)+30;
    g.minZ=Math.min(...zs)-30;g.maxZ=Math.max(...zs)+30;
    g.key=g.bike?'bikes':'walkers';
  }
  function view(name){
    stop();
    const scene=walks[name],g=streams.find(item=>item.id===scene.id&&item.bike===!!scene.bike);
    tour={g,scene};
    g.distance=g.route.offset(scene.x,scene.z)-g.slots[0].offset;
    const {x,z}=g.route.at(g.distance+g.slots[0].offset);
    aim.set(x,en.city.height(x,z)+1,z);
    return {x,z,az:scene.az,tilt:scene.tilt,dist:scene.dist};
  }
  function update(dt,day,winter){
    for(const [key,t] of tiles)if(t.tile.state!==2)tiles.delete(key);
    if(tour&&(!state[tour.g.key]||(started&&rig.follow!==follow)))stop();
    if(tour&&!started&&Math.hypot(rig.pose.x-aim.x,rig.pose.z-aim.z)<1&&
       Math.abs(rig.pose.dist-tour.scene.dist)<.8&&height(aim.x,aim.z)!==undefined){
      started=true;
      rig.startFollow(follow);
    }
    const detailed=en.mpp<.34,cap=en.quality==='mini'?90:170;
    let visible=0;
    // Keep motion continuous across zoom changes, even when figures are too small to draw.
    for(const g of streams){
      if(g!==tour?.g||started)g.distance=(g.distance+dt*g.speed)%g.route.length;
      if(!state[g.key]||(!detailed&&g!==tour?.g))continue;
      const {x,z,dist}=rig.pose;
      const reach=dist*1.35;
      if(g!==tour?.g&&(x+reach<g.minX||x-reach>g.maxX||z+reach<g.minZ||z-reach>g.maxZ))continue;
      const density=footfall(U.uHour.value,day,g.bike,winter);
      for(const slot of g.slots){
        const tracking=tour?.g===g&&slot===g.slots[0];
        if(!tracking&&(slot.threshold>density||visible>=cap||!detailed))continue;
        const s=g.distance+slot.offset,p=g.route.at(s),y=height(p.x,p.z);
        if(tracking&&started)aim.set(p.x,(y??en.city.height(p.x,p.z))+1,p.z);
        if(y===undefined||!detailed)continue;
        sphere.center.set(p.x,y+.95,p.z);sphere.radius=1.65;
        if(!en.frustum.intersectsSphere(sphere))continue;
        const half=g.bike?.54:.27;
        const a=height(p.x-half*p.dx,p.z-half*p.dz)??y;
        const b=height(p.x+half*p.dx,p.z+half*p.dz)??y;
        model.draw(p,y,Math.atan2(b-a,2*half),g.bike,s,tracking?.055:slot.seed,slot.phase);
        visible++;
      }
    }
    model.flush();
  }
  return {tile,update,view,stop,get watching(){return tour?.scene.caption;}};
}
