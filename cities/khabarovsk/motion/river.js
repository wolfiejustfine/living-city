import {Color,Group,Matrix4,Sphere,Vector3} from 'three';
import {B,Batch,hull,MODELS} from '../../../web/src/live/models.ts';
import {inland} from '../../../web/src/engine/water.ts';
import {circuit,iceFraction,surface} from './river-paths.js';

function tram(){
  const b=new B(), glass='#234154',white='#fffcf0',blue='#106080';
  hull(b,36,7.4,1.44,blue,.83,.225);
  b.box(0,1.45,.65,6.85,.3,30,white)
   .box(0,1.74,1.15,6.36,2.4,26.8,white,{tx:.28,tz:1.2})
   .box(0,3.98,1.27,6.86,.21,27.53,white)
   .box(0,4.2,-6.67,5.02,2.12,8.35,white)
   .box(0,4.99,-6.67,5.09,1.06,8.44,glass,{glow:1})
   .box(0,6.3,-6.7,5.65,.24,9.12,blue,{tint:1})
   .box(0,6.53,-6.4,.15,2.29,.15,white)
   .box(0,8.77,-6.4,.23,.22,.23,'#fff',{glow:7})
   .box(0,4.2,.24,1.42,2.36,1.72,'#e26334',{tz:.33,dz:.2})
   .box(0,6.56,.44,1.45,.38,1.45,'#213037');
  for(const s of [-1,1]){
    for(let i=0;i<14;i++)b.box(s*3.085,2.53,-10.65+i*1.79,.22,.99,1.47,glass,{glow:1});
    b.box(s*3.33,4.32,5.72,.083,.086,17.92,white)
     .box(s*3.33,5.05,5.72,.083,.086,17.92,white)
     .box(s*2.52,5.8,-10,.25,.27,.25,white,{glow:s<0?4:5});
    for(let i=0;i<10;i++)b.box(s*3.33,4.17,-3.18+i*1.97,.094,.92,.094,white);
    for(let i=0;i<7;i++)b.box(s*1.93,4.19,1.89+i*1.83,1.64,.53,.73,'#b97542');
    for(let i=0;i<4;i++)b.box(s*3.68,.7,-8.5+i*7,.32,.92,.85,'#182731');
  }
  b.box(0,2.53,-11.91,5.25,.98,.17,glass,{glow:1});
  return b.build();
}

function barge(){
  const b=new B();
  hull(b,62,13,1.74,'#773c2d',.5,.1);
  b.box(0,1.74,1.85,12.7,.26,56.9,'#503b32');
  for(const s of [-1,1]){
    b.box(s*5.96,2,2,.56,1.68,54,'#974d2e');
    for(let j=0;j<=18;j++)b.box(s*6.28,1.75,-25+j*3,.16,1.99,.26,'#653526');
    b.box(0,2,2+s*26.73,11.9,1.68,.53,'#884831');
    b.box(s*4.8,2,-25.5,.39,.45,.39,'#fff',{glow:s<0?4:5});
  }
  // Rubber push knees on the stern contact the tug's tapered bow.
  for(const s of [-1,1])b.box(s*1.6,.06,31.68,.78,2.1,1.94,'#263038');
  for(let i=0;i<5;i++){
    const z=-19+i*10.48;
    b.box(0,2,z,11.36,2.56+(i%3)*.28,10.43,i%2?'#c19862':'#bc9156',{tx:7,tz:5.8});
  }
  return b.build();
}

const warm=new Color('#d05031'),azure=new Color('#1689a3'),sand=new Color('#d9ab70');
const scenes={
  ferry:{start:735,dist:235,az:87,tilt:18,speed:5.7,count:4},
  barge:{start:2000,dist:345,az:67,tilt:22,speed:3.1,count:4}
};

export function riverMotion(en){
  const water=new Map(),group=new Group(),aim=new Vector3(),sphere=new Sphere();
  en.scene.add(group);
  const batch=geo=>new Batch(geo,false,group,obj=>en.casters.push(obj),8);
  const passenger=batch(tram()),cargo=batch(barge()),tug=batch(MODELS.tug.geo);
  const transform=new Matrix4(),pitch=new Matrix4(),offset=new Matrix4();
  const lines=Object.entries(scenes).map(([kind,scene])=>({
    kind,...scene,...circuit(kind),distance:scene.start
  }));
  function tile(t,s){
    if(s.wp)water.set(t.tx+'_'+t.ty,{tile:t,height:surface(t.cx,t.cz,s.wp,s.wi)});
  }
  function height(x,z){
    return water.get(Math.floor(x/1000)+'_'+Math.floor(-z/1000))?.height(x,z);
  }
  let pending=null,active=null,last,viewDistance,mode='day',nextSeason=0;
  const state={boats:true};
  function stop(){
    pending=active=null;
    if(en.rig.follow===follow)en.rig.follow=null;
  }
  function follow(){return aim;}
  function season(m){
    mode=m;
    inland.uIce.value=m==='ice'?1:m==='now'?iceFraction(Date.now()):0;
    if(inland.uIce.value>0)stop();
    nextSeason=Date.now()+60000;
  }
  function view(kind){
    stop();
    if(kind==='ice')return {x:-1590,z:831,dist:2240,az:67,tilt:26};
    const line=lines.find(r=>r.kind===kind);
    line.distance=line.start;
    const {x,z}=line.at(line.start);
    aim.set(x,height(x,z)??28,z);
    pending=line;
    const cam=en.rig.cam;
    const minWidth=kind==='ferry'?46:115;
    viewDistance=Math.max(line.dist,minWidth/(2*cam.aspect*Math.tan(cam.fov*Math.PI/360)));
    return {x,z,dist:viewDistance,az:line.az,tilt:line.tilt};
  }
  function draw(line,i,time){
    const s=line.distance+i*line.length/line.count;
    const {x,z}=line.at(s),y=height(x,z);
    const ferry=line.kind==='ferry',half=ferry?18:45;
    if(i===0&&(pending===line||active===line))aim.set(x,y??28,z);
    if(y===undefined)return;
    sphere.center.set(x,y,z);sphere.radius=half+120;
    if(!en.frustum.intersectsSphere(sphere))return;
    const a=line.at(s-half),b=line.at(s+half),dx=b.x-a.x,dz=b.z-a.z;
    const len=Math.hypot(dx,dz),nx=dx/len,nz=dz/len;
    const rise=(height(b.x,b.z)??y)-(height(a.x,a.z)??y);
    const bob=ferry?.046*Math.sin(time*1.36+i):0;
    transform.makeRotationY(Math.atan2(-nx,-nz))
      .multiply(pitch.makeRotationX(Math.atan2(rise,len))).setPosition(x,y+bob,z);
    if(ferry)passenger.add(transform,i%2?warm:azure,.15*i,0);
    else{
      // The pusher and barge share one rigid frame, including on bends.
      cargo.add(offset.copy(transform).multiply(pitch.makeTranslation(0,0,-14)),sand,.4,0);
      tug.add(offset.copy(transform).multiply(pitch.makeTranslation(0,0,30.8)),warm,.1,0);
    }
    const w=inland.uWakes.value[inland.uWakeCount.value++];
    w.set(x-nx*(half-2),z-nz*(half-2),nx,nz);
  }
  en.onFrame.push((dt,now)=>{
    const step=last===undefined?dt:Math.min(.4,(now-last)/1000);
    last=now;
    if(mode==='now'&&Date.now()>=nextSeason)season(mode);
    for(const [key,t] of water)if(t.tile.state!==2)water.delete(key);
    inland.uWakeCount.value=0;
    if(!state.boats||inland.uIce.value>0)stop();
    else{
      if(pending){
        const p=en.rig.pose;
        if(Math.hypot(en.rig.goal.x-aim.x,en.rig.goal.z-aim.z)>5)stop();
        else if(Math.hypot(p.x-aim.x,p.z-aim.z)<2&&Math.abs(p.dist-viewDistance)<1&&height(aim.x,aim.z)!==undefined){
          active=pending;pending=null;en.rig.startFollow(follow);
        }
      }
      if(active&&en.rig.follow!==follow)active=null;
      for(const line of lines){
        if(pending!==line)line.distance=(line.distance+step*line.speed)%line.length;
        if(en.mpp<4)for(let i=0;i<line.count;i++)draw(line,i,now*.001);
      }
    }
    for(const model of [passenger,cargo,tug])model.flush();
  });
  return {state,view,stop,season,tile,get ice(){return inland.uIce.value;},get mode(){return mode;},
    get watching(){return (pending||active)?.kind;}};
}
