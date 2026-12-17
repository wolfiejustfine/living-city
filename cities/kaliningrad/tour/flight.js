// Local metre coordinates. Keep the centre of motion on the route and lift the
// eye before a turn. An eased logarithmic zoom keeps the last metres readable.
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*t*(10+t*(6*t-15));
export function flight(from,to){
 const start={...from},end={...to};
 const turn=((end.az-start.az)%360+540)%360-180;
 const travel=Math.hypot(end.x-start.x,end.z-start.z);
 const zoom=Math.abs(Math.log(end.dist/start.dist));
 const arc=Math.min(10500,travel*1.12+Math.abs(turn)*1.25);
 const duration=Math.min(7.5,1.3+Math.log1p(travel/310)*.91+Math.abs(turn)/73+zoom*.52);
 return {duration,end,at(seconds){
  if(seconds<=0)return {...start};
  if(seconds>=duration)return {...end};
  const u=seconds/duration,s=ease(u),rise=Math.sin(Math.PI*u)**2;
  const tilt=mix(start.tilt,end.tilt,s);
  const elevation=Math.min(17,travel/160+Math.abs(turn)/10);
  return {x:mix(start.x,end.x,s),z:mix(start.z,end.z,s),
   az:start.az+turn*s,tilt:tilt+rise*Math.min(78-tilt,elevation),
   dist:Math.exp(mix(Math.log(start.dist),Math.log(end.dist),s))+arc*rise};
 }};
}

// One clock advances both the camera and the reading time. Pauses preserve
// the exact position. A stopped clock never schedules a delayed navigation.
export function director(rig,advance,refresh){
 let leg=null,elapsed=0,reading=0,waiting=0,hold=9,playing=false,frozen=false,detached=false;
 const reset=()=>{elapsed=reading=waiting=0;frozen=false;detached=false};
 const self={
  get flying(){return !!leg},get playing(){return playing},get detached(){return detached},
  get paused(){return frozen||!playing&&reading>0},
  get progress(){return Math.min(1,reading/hold)},
  visit(target,instant,seconds=9){
   reset();hold=seconds;
   rig.snap({...rig.pose});
   leg=instant?null:flight(rig.pose,target);
   if(instant)rig.snap(target);
   refresh();
  },
  pause(){playing=false;frozen=!!leg;refresh()},
  play(){playing=true;frozen=false;refresh()},
  manual(){leg=null;playing=false;reset();detached=true;refresh()},
  stop(){leg=null;playing=false;reset();refresh()},
  finishLeg(){if(leg)rig.snap(leg.end);leg=null;frozen=false},
  tick(dt,ready,blocked){
   if(blocked||frozen)return;
   if(leg){
    elapsed+=dt;
    rig.snap(leg.at(elapsed));
    if(elapsed>=leg.duration)leg=null;
    return;
   }
   if(!playing)return;
   if(!ready&&(waiting+=dt)<3)return;
   reading+=dt;
   if(reading>=hold){reading=0;advance()}
  }
 };
 return self;
}
