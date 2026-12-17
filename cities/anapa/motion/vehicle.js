import {B} from "../../../web/src/live/models.ts";
export function vehicle(van){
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
