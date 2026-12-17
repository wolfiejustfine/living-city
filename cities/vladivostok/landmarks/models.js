import {Kit,rgb,glass,ivory,gold,stone} from './kit.js';
const slate='#514948',sand='#e2bc8f',claret='#883837',steel='#8c9ca2',blue='#436681',sign='#ca292e',sides=[-1,1];

// The long concourse follows the railway. The entrance wing is offset 4.5 m.
export function station(low){
 const b=new Kit(),box=b.box.bind(b);
 const hall=(x,z,w,d,h)=>{
  box(x,-5,z,w,6,d,claret);box(x,1,z,w,h-1,d,'#f1d9b2');
  box(x,h-.6,z,w+.9,.6,d+.9,ivory);
  box(x,h,z,w+.65,3.8,d+.6,slate,{tx:Math.min(w*.27,4),tz:d*.43});
 };
 hall(0,-12.5,91,16,10.6);
 for(const x of [-39,39]){
  hall(x,-12.4,11.8,16.9,12.4);
  for(const z of [-5.7,-19.2]){
   box(x,12.4,z,6,4.7,4.6,'#645539',{tx:2.6,tz:2});
   box(x,17,z,.18,1.9,.18,gold);
  }
  if(!low)for(const z of [-21, -3.84])b.window(x,1.5,z,5.7,7.8,.4);
 }
 hall(-4.5,5.3,20.8,19.8,12.5);
 box(-4.5,12.25,8,13.7,5.7,14.4,slate,{tx:2.25,tz:2});
 box(-4.5,17.92,8,9.3,.24,10.6,'#826a52');
 for(const s of sides){
  const x=-4.5+s*8.6;
  box(x,-2,15,3.85,12.5,4.6,sand);
  box(x,10.5,15,4.35,4.3,5.1,'#655943',{tx:1.98,tz:2.36});
  box(x,14.8,15,.16,1.8,.16,gold);
  if(!low){b.window(x,1.3,17.35,1.35,4.1);b.window(x,6.6,17.35,1,2.4)}
 }
 // Recessed doors, a three-bay arcade, and the curved front cornice.
 box(-4.5,-2,17.5,14,2.8,6.8,stone);
 for(let i=0;i<4;i++)box(-10.8+4.2*i,.8,17.9,1,4,5.5,ivory);
 for(const x of [-8.7,-4.5,-.3]){
  box(x,.8,15.3,3.4,4,.5,'#402f2b');
  if(!low)for(let j=0;j<14;j++){
   const pt=i=>[x+1.6*Math.cos(i*Math.PI/14),4.35+1.6*Math.sin(i*Math.PI/14),20.62];
   const p=pt(j),q=pt(j+1);
   b.quad(p,[p[0],6.12,20.62],[q[0],6.12,20.62],q,rgb(sand));
   b.quad(q,[q[0],q[1],15.56],[p[0],p[1],15.56],p,rgb(sand));
  }
  b.arch(x,4.35,20.66,1.61,.55,ivory,null,low?5:13);
  if(!low){
   b.arch(x,4.35,20.69,1.59,.12,sand);
   b.arch(x,4.35,15.59,1.58,.22,ivory,glass);
   for(const a of [-1,0,1])box(x+a*1.35,.8,15.63,.13,3.6,.18,'#ac835d');
   box(x,3.77,15.66,3.3,.13,.12,gold);
  }
 }
 for(let i=0;i<(low?7:21);i++){
  const n=low?7:21,w=13.7/n,x=(i+.5-n/2)*w;
  const h=5.75+2.55*Math.sqrt(1-(x/6.89)**2);
  box(x-4.5,5.5,17.92,w+.013,h-5.5,5.52,sand);
  box(x-4.5,h-.28,17.91,w+.02,.48,5.95,ivory);
  if(!low)box(x-4.5,h-.65,20.73,w,.15,.28,ivory);
 }
 if(low)return b.build();
 for(let i=0;i<5;i++)box(-4.5,-.15+i*.18,21.8-i*.31,14.4-i*.2,.2,1.45,stone);
 for(const s of sides){
  b.beam(-4.5,13.74,-4.5+s*2.9,11.73,15.67,.43,.65,ivory);
  box(-4.5+s*4,11.7,15.36,5,.45,.6,ivory);
  for(let i=0;i<6;i++)box(-4.5+s*(2+i*.78),10.75,15.32,.32,.78,.39,ivory);
 }
 b.arch(-4.5,10,15.5,1.36,.3,gold,blue);
 box(-4.5,8,15.35,2.74,2,.25,blue);
 b.clock(-4.5,9.81,15.74,1.01);
 for(const x of [-7.4,-4.5,-1.6])b.window(x,12.85,15.21,1.13,1.55);
 box(-4.5,14.65,14.88,11.85,.16,.4,stone);
 box(-4.5,16.29,14.15,11.1,.12,.32,stone);
 b.sign('ВЛАДИВОСТОК',14.86,15.1,.277,sign,-4.5);
 for(const angle of [0,Math.PI])b.turn(angle,()=>{
  const z=angle?20.56:-4.41;
  for(let x=-30;x<32;x+=5){
   if(!angle&&x>-16&&x<8)continue;
   b.window(x,1.27,z,3.55,5.27,.25);
   b.window(x,7.7,z,1.06,1.94,.16);
   box(x+2.39,1,z,.41,9,.5,ivory);
   box(x,6.98,z,4.8,.29,.45,ivory);
  }
 });
 for(const s of sides)b.turn(s*Math.PI/2,()=>{
  for(const offset of [-5,0,5])b.window(12.5*s+offset,1.4,45.55,3.3,6.6);
  for(let i=0;i<4;i++)b.window((-12+i*4.6)*s,1.5,10.45-s*4.5,2.8,7.2);
 });
 return b.build();
}

export function terminal(low){
 const b=new Kit(),box=b.box.bind(b);
 box(-1,-3,0,160,8,53,'#d7c6a9');
 box(-1,5,0,162,.68,54,ivory);
 box(-1,5.68,-1,158,12.8,43,glass,{glow:1});
 box(-1,18.48,0,162,.88,54,ivory);
 box(0,19.36,0,55,5.25,33,blue,{glow:1});
 box(0,24.61,0,65,1.1,42,ivory);
 for(const s of sides){
  box(-1+s*72,5.67,0,14,12.8,48,'#d3c7ac');
  for(let i=0;i<3;i++)box(-1+s*72,7.2+i*4,24.04,11,1.35,.17,glass,{glow:1});
 }
 for(let i=-6.5;i<7;i++)box(i*9.7,5.61,24,.81,12.9,.86,ivory,{dz:2.33});
 if(low)return b.build();
 for(const angle of [0,Math.PI])b.turn(angle,()=>{
  const z=angle?22.57:20.57;
  for(let i=-26;i<=26;i++)box(i*2.5,5.65,z,.19,12.84,.27,steel);
  for(let i=1;i<=5;i++)box(0,5.67+i*2.54,z,130,.13,.36,steel);
  for(let i=-17;i<=17;i++)box(i*4,.43,26.61,2.8,2.23,.33,glass,{glow:1});
  for(let i=-10;i<=10;i++)box(i*2.63,19.35,16.55,.18,5.28,.26,steel);
  for(let i=-3;i<=3;i++)box(i*9,19.35,17,.47,5.28,.48,ivory,{dz:3});
  for(let i=-37;i<=37;i++)box(i*2,19.36,26.6,.09,.91,.11,steel);
  box(0,20.26,26.6,148,.1,.11,steel);

  b.sign('ВЛАДИВОСТОК',26.11,.37,.98,sign);
 });
 box(0,25.71,0,45,5.63,.56,ivory);
 for(const s of sides)for(let i=0;i<3;i++)box(-1+s*79,7+i*4,0,.2,1.64,42,glass,{glow:1});
 return b.build();
}

export function theatre(low){
 const b=new Kit(),box=b.box.bind(b),metal='#d2dbdc',copper='#97472b';
 // Three stepped volumes uphill from the entrance. Datum is the lobby floor.
 for(const [x,w,d,h,colour] of [[-42,33.8,46,29,'#5586a1'],[-8.5,33.3,55,33,'#44748f'],[32,48,64,33,copper]]){
  box(x,-13,0,w,13,d,'#afa28f');
  box(x,0,0,w,h,d,colour,{glow:colour===copper?0:1});
  box(x,h,0,w+.66,1,d+.66,colour===copper?'#743923':metal);
  for(const s of sides){
   for(const a of sides)box(x+a*(w/2-.5),0,s*d/2,1.04,h,.88,metal);
   if(low)continue;
   if(colour===copper){
    for(let i=1;i<6;i++)box(x,i*5.5,d*s/2,w,.28,.39,'#d59e7c');
   }else{
    for(let i=-6;i<=6;i++)box(x+2.46*i,0,d*s/2,.27,h,.65,metal);
    for(let i=1;i<12;i++)box(x,i*h/12,d*s/2,w,.14,.28,steel);
   }
  }
  if(colour!==copper)b.turn(-Math.PI/2,()=>{
   const z=w/2-x;
   for(let i=-8;i<=8;i++)box(i*d/17,0,z,.46,h,.63,metal);
   if(!low)for(let i=1;i<13;i++)box(0,i*h/13,z,d,.13,.24,steel);
  });
 }
 box(57,0,0,3.55,27,37,'#934b30');
 box(-54,5.4,0,16,.91,32,ivory);
 box(-58,-9,0,10,9,46,stone);
 if(!low){
  for(let i=0;i<23;i++)box(-63.22-i*.44,-14,0,.45,13.63-i*.37,31,stone);
  for(const z of [-14,-7,7,14])box(-61,0,z,.29,5.45,.29,metal);
  for(let j=0;j<7;j++)box(-61,5.18,4*j-12,.39,.21,3.9,ivory,{glow:7});
  for(let i=-7;i<=7;i++)box(-42.5,-5,i*3,40,4,1.93,glass);
  for(const s of sides){
   for(let i=0;i<14;i++)box(8+i*3.48,2,s*32.1,.11,31,.32,'#743923');
   for(let i=0;i<5;i++)box(0,5+i*4,s*27.87,14,1.21,.36,glass);
  }
  for(const x of [18,31,44])box(x,34,0,8,1.6,17,steel);
 }
 return b.build();
}

export function submarine(low){
 const b=new Kit(),box=b.box.bind(b),gray='#a1acb1',dark='#253944';
 for(const x of [-24,-9,8,25])box(x,-3,0,2.4,6.1,5.9,'#744941',{tz:1});
 b.turn(Math.PI/2,()=>{
  b.tube(0,[[-39,.08,4.6],[-35,1.42,4.1],[-28,2.32,3.85],[-17,3.13,3.77],[-7,3.23,3.72],[15,3.23,3.72],[25,2.84,4.04],[33,1.93,4.68],[38.7,.08,5.81]],low?10:20,(_,j)=>Math.cos((j+.5)*Math.PI*2/(low?10:20))>.31?gray:'#385c4c');
 });
 box(0,6.09,0,62,.69,3.68,gray,{tx:1,tz:.28});
 box(-1,6.72,0,14.4,1.7,2.94,gray,{tx:1});
 box(-.3,8.35,0,8.3,2.6,2.84,'#657780',{tx:.47});
 box(-.3,10.94,0,8.21,.27,3.01,dark);
 for(const x of [-2,1])box(x,11.19,0,.18,x<0?4.4:5.8,.18,steel);
 box(-35,1.85,0,3.6,4,.27,'#385c4c');
 box(-34,3.1,0,3,.21,8,'#385c4c');
 if(!low){
  for(const angle of [0,Math.PI])b.turn(angle,()=>{
   b.sign('С-56',8.58,1.51,.27,ivory);
   for(let j=-16;j<=16;j++){
    box(j*1.83,6.72,1.48,.062,.77,.062,dark);
    if(Math.abs(j)<13)box(j*1.83,5.35,2.79,1.26,.21,.23,dark);
   }
   for(const y of [7.05,7.49])box(0,y,1.48,59,.049,.05,dark);
   for(let j=-2;j<=2;j++)box(j*1.15,10.14,1.436,.66,.43,.09,dark);
  });
  for(const x of [-12,13]){
   box(x,6.77,0,.99,1.41,.84,steel);
   b.beam(x,8.1,x+Math.sign(x)*3.29,8.79,0,.2,.26,dark);
  }
  box(-28,6.78,0,.09,3.42,.09,dark);
  box(-29,9.12,0,2,.98,.08,'#f1e8d5');
  box(-29,9.12,.06,2,.21,.05,blue);
 }
 return b.build();
}

export function arch(low){
 const b=new Kit(),box=b.box.bind(b),brick='#a34e32',tile='#3165a6';
 for(const x of sides)for(const z of sides){
  const u=x*3,v=z*3;
  box(u,-2.36,v,2.47,3.87,2.47,'#864335',{tx:.42,tz:.42});
  box(u,1.51,v,1.64,2.76,1.64,brick);
  box(u,3.96,v,1.95,.36,1.95,ivory);
  if(!low)for(let i=0;i<6;i++)box(u,1.64+i*.4,v,1.69,.13,1.69,ivory);
 }
 for(let i=0;i<4;i++)b.turn(i*Math.PI/2,()=>{
  const n=low?8:22;
  for(let k=0;k<n;k++){
   const a=k*Math.PI/n,c=(k+1)*Math.PI/n;
   const pt=(t,z)=>[2.18*Math.cos(t),4.15+2.18*Math.sin(t),z];
   const p=pt(a,3.88),q=pt(c,3.88);
   b.quad(p,[p[0],6.88,3.88],[q[0],6.88,3.88],q,rgb(sand));
   b.quad(q,pt(c,2.12),pt(a,2.12),p,rgb(brick));
  }
  for(const x of sides)box(3*x,4.32,3,1.65,2.49,1.7,sand);
  b.arch(0,4.15,3.92,2.19,.25,ivory,null,n);
  if(low)return;
  b.arch(0,4.15,3.94,2.5,.1,brick);
  for(let j=-8;j<=8;j++)box(.43*j,6.81,3.98,.19,.41,.19,brick);
  for(const x of sides){
   box(x*2.7,7.32,3.05,1.14,1.6,1.07,brick);
   box(x*2.7,8.92,3.05,1.47,1.83,1.49,tile,{tx:.72,tz:.72});
   b.beam(0,10.63,x*1.41,9.27,3.61,.25,.29,ivory);
   b.beam(0,10.91,x*1.51,9.39,3.64,.11,.21,gold);
  }
  b.arch(0,8.38,3.61,1.12,.27,ivory,sand);
  box(0,7.38,3.53,2.2,1.05,.13,sand);
  // Copper ribs on each of the four slopes.
  for(const x of [-3.55,-1.79,0,1.79]){
   const pt=(t,dx)=>[x*(1-t)+dx,10.64+t*4.66,3.62-t*3.53];
   b.quad(pt(0,-.045),pt(0,.045),pt(.99,.035),pt(.99,-.035),rgb(gold));
  }
  b.lathe(0,3.67,[[7.92,.01],[8.49,.47],[9.04,.01]],gold,10);
 });
 box(0,6.78,0,8.18,.59,8.18,ivory);
 box(0,7.37,0,6.87,2.92,6.87,brick);
 box(0,10.29,0,7.54,.35,7.54,ivory);
 box(0,10.64,0,7.16,4.66,7.16,tile,{tx:3.52,tz:3.52});
 b.lathe(0,0,[[15.24,.08],[15.58,.29],[15.92,.07],[16.4,.01]],gold,8);
 return b.build();
}
