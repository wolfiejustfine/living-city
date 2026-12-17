import {Kit} from './kit.js';
const dark='#323f48',metal='#536e80',steel='#7795a2',gold='#eba94f',cream='#efdec4';
export function honey(){
 const b=new Kit(),y=[1.6875,3.1875,4.0625,4.0625,3.1875,1.6875];
 for(const z of [-3.76,3.76]){
  for(let i=0;i<5;i++){
   const x=-18.46+i*7.384;
   for(const dy of [.09,.93,1.19])b.beam(x,y[i]+dy,x+7.384,y[i+1]+dy,z,.085,.11,dark);
   for(let j=0;j<6;j++){
    const u=x+j*7.384/6,h=y[i]+(y[i+1]-y[i])*j/6;
    b.box(u,h,z,.089,1.21,.11,dark);
    b.beam(u,h+.92,u+.61,h+.13,z,.057,.06,dark);
    b.beam(u+.61,h+.13,u+1.23,h+.92,z,.057,.06,dark);
    b.box(u+.59,h+.95,z,.15,.17,.145,gold);
   }
  }
  for(const i of [0,1,4,5]){
   const x=-18.46+i*7.384,h=y[i];
   b.box(x,h,z,.38,.72,.38,dark).box(x,h+.5,z,.15,2.77,.15,dark)
    .box(x,h+3.26,z,.48,.61,.48,'#ffeac9',{glow:7})
    .box(x,h+3.87,z,.69,.36,.69,dark,{tx:.34,tz:.34});
  }
 }
 return b.build();
}
export function liftBridge(){
 const b=new Kit();
 // The road mesh is baked at 4.31 m. The upper level is static.
 b.box(0,10.48,0,115,.78,11.9,metal);
 for(const z of [-2.98,2.98]){
  b.box(0,11.25,z,115,.21,4.25,'#837365');
  for(const d of [-.78,.78])b.box(0,11.44,z+d,115,.14,.12,dark);
 }
 for(const s of [-1,1]){
  const z=s*5.96;
  for(const y of [4.1,10.49])b.box(0,y,z,115,.49,.49,steel);
  for(let i=0;i<20;i++){
   const x=(i-10)*5.75;
   b.beam(x,i%2?10.6:4.34,x+5.75,i%2?4.34:10.6,z,.43,.45,metal);
   b.box(x,4.4,z,.18,6.17,.23,metal);
   b.box(x,11.2,z,.088,1.22,.11,dark);
  }
  b.box(0,12.41,z,115,.1,.11,dark);
  b.beam(-31,43.2,0,41,z,.112,.12,dark);b.beam(0,41,31,43.2,z,.112,.12,dark);
 }
 for(const x of [-55,55]){
   for(const z of [-5.7,5.7])b.box(x,-1,z,3.2,11.67,1.22,metal);
   b.box(x,9.85,0,3.2,.73,12.4,steel);
 }
 for(const x of [-31,31]){
  b.box(x,-2,0,7.15,6.14,16.9,'#817a71',{tx:.4,tz:.4});
  for(const z of [-7.2,7.2]){
    for(const d of [-2.41,2.41])b.box(x+d,3.97,z,.54,36.16,.65,metal);
    for(let i=0;i<6;i++){
      const y=4.2+i*6;
      b.box(x,y,z,5.25,.25,.44,steel);
      b.beam(x-2.42,y,x+2.42,y+6,z,.24,.31,steel);
      b.beam(x+2.42,y,x-2.42,y+6,z,.21,.23,metal);
    }
    b.box(x,13,z,3.24,5.33,.68,dark);
  }
  b.turn(Math.PI/2,()=>{
   for(let i=0;i<4;i++){
    const y=16+i*6;
    b.beam(-7.12,y,7.12,y+6,x,.33,.41,steel);
    b.beam(7.12,y,-7.12,y+6,x,.33,.41,metal);
   }
  });
  b.box(x,39.8,0,7,1.25,17.55,metal).box(x,41,0,5.97,3.45,15.77,'#adaca4')
   .box(x,44.45,0,6.65,1.39,16.6,dark,{tx:3.31})
   .box(x,45.83,0,.24,.29,.24,'#ed4a39',{glow:4});
  for(const side of [-1,1]){
    for(let i=-4;i<=4;i++)b.box(x+3*side,42,i*1.67,.1,1.97,1.21,dark,{glow:1});
    for(let i=-1;i<=1;i++)b.box(x+1.64*i,42,7.91*side,1.21,1.97,.1,dark,{glow:1});
  }
 }
 return b.build();
}
export function shed(cold){
 const b=new Kit(),l=cold?90:133,w=cold?44:47,h=cold?13:9,panels=cold?2:3;
 b.box(0,-3,0,l,h+3,w,cold?'#c2cac9':'#bd9b7a');
 for(let i=0;i<panels;i++){
   const z=w*((i+.5)/panels-.5);
   b.box(0,h,z,l+.54,2.7,w/panels+.12,cold?'#658798':'#925344',{tz:w/panels/2})
    .box(0,h+2.28,z,l-6,.95,2.6,steel).box(0,h+3.17,z,l-5,.25,3,cream);
 }
 for(const side of [-1,1]){
  const z=side*w/2;
  for(let i=0;i<l/10-1;i++){
   const x=-l/2+8.5+10*i;
   b.box(x,.46,z,5.86,5.3,.24,metal).box(x,5.81,z+.42*side,6.6,.3,1.26,dark)
    .box(x,6.61,z,7.8,1.1,.19,dark,{glow:1});
   for(let j=-1;j<=1;j++)b.box(x+j*1.86,.51,z, .12,5.25,.34,steel);
   b.box(x-4.9,0,z,.46,h,.51,cream);
  }
 }
 return b.build();
}
export const yards=[[-1750,291,-1.055],[-1618,439,-1.055],[-1478,371,-1.055],[-1358,291,-1.055],[-1186,291,-1.055],[-1666,387,-.97],[-1546,559,-.97],[-1406,291,-.97],[-1286,291,-.97],[-1490,247,-.11],[-1370,259,-.11],[-1250,259,-.11],[-1130,283,-.11]];
export function freight(){
 const b=new Kit(),colors=['#aa4634','#176283','#dd8d38','#547f75','#d1c9b0','#9a382d'];
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<(i+j)%3+1;k++){
   const x=(i-1)*6.19,z=(j-.5)*2.59,y=k*2.6;
   b.box(x,y-.04,z,6.06,2.58,2.43,colors[(i+3*j+2*k)%6]);
   for(const side of [-1,1]){
     b.box(x+side*3.04,y+.06,z,.07,2.34,.1,dark);
     b.box(x,y+2.35,z+side*1.21,6,.12,.06,dark);
   }
 }
 return b.build();
}
