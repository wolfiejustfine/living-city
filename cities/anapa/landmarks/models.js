import {Kit,ivory,glass,gold,rgb} from './kit.js';
const sides=[-1,1],pi=Math.PI,iron='#27313a';
// Front is local +Z. All dimensions except footprint and pose are estimates.
function cross(b,x,y,z,s){
 b.box(x,y,z,.105*s,1.8*s,.11*s,gold);
 b.box(x,y+1.02*s,z,1.12*s,.1*s,.1*s,gold);
 b.box(x,y+1.46*s,z,.6*s,.08*s,.08*s,gold);
 b.beam(x-.36*s,y+.55*s,x+.36*s,y+.31*s,z,.08*s,.11*s,gold);
}
function arc(b,x,y,z,r,w,d,col,n=14){
 for(let i=0;i<n;i++){
  const a=i*pi/n,t=(i+1)*pi/n;
  b.beam(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(t),y+r*Math.sin(t),z,w,d,col);
 }
}
export function gate(low){
 const b=new Kit(),sand='#d6b995',limestone='#f5e3bf',shadow='#826955',r=2.38,h=2.65,D=6.4;
 const n=low?10:28;
 for(const s of sides)b.box(s*(6.43+r)/2,-1,0,6.43-r,8.9,2*D,sand);
 // The passage is open from end to end, including the underside of the vault.
 const edge=(i,z)=>[-r*Math.cos(i*pi/n),h+r*Math.sin(i*pi/n),z];
 for(let i=0;i<n;i++){
  const a=edge(i,D),c=edge(i+1,D),d=edge(i+1,-D),e=edge(i,-D),top=p=>[p[0],7.9,p[2]];
  b.quad(a,c,top(c),top(a),rgb(sand));
  b.quad(d,e,top(e),top(d),rgb(sand));
  b.quad(e,d,c,a,rgb(shadow));
 }
 b.box(0,7.88,0,13.43,.24,13.38,shadow);
 b.box(0,8.12,0,13.9,.26,13.85,limestone);
 b.box(0,8.38,0,14.18,.68,14.12,'#8b5140',{tx:5.95,tz:6.96});
 if(!low){
  b.box(0,-.8,0,13.93,1.05,13.98,'#c7b9a2');
  b.box(0,-.82,8.74,13.93,1.07,3.54,'#c7b9a2');
  for(let i=-5;i<=5;i++)b.box(i*1.22,.25,8.7,1.197,.025,3.51,i%2?'#e1cfb1':'#dac8a9');
  const blocks=['#d9c4a6','#e1ceb2','#d5ba95','#ebd6b8','#d7c3a9','#cbb196'];
  for(let f=0;f<4;f++)b.turn(f*pi/2,()=>{
   for(let j=0;j<21;j++)for(let k=-6;k<=6;k++){
    const x=(k+(j%2?.25:-.25))*1.065,y=j*.394-.39;
    const l=Math.max(-6.43,x-.515),u=Math.min(6.43,x+.515);
    if(!(f%2)&&y<5.25&&Math.abs(x)<.52+Math.sqrt(7.23-Math.max(0,y-h)**2))continue;
    if(u>l)b.quad([l,y,6.46],[u,y,6.46],[u,y+.377,6.46],[l,y+.377,6.46],rgb(blocks[(j*31+k*k+3*k+6*f+Math.abs(k*j))%6]));
   }
   for(let k=-8;k<=8;k++)b.box(k*.75,7.65,6.49,.38,.28,.48,limestone);
   if(f%2)b.box(0,2.52,6.5,12.99,.14,.23,limestone);else for(const s of sides)b.box(4.44*s,2.52,6.5,4,.14,.23,limestone);
  });
  for(const s of sides)b.turn(s<0?pi:0,()=>{
   for(const sign of sides){
    b.box(sign*2.56,-.52,6.5,.38,3.18,.32,limestone);
    b.box(sign*2.59,2.49,6.52,.62,.22,.46,ivory);
   }
   for(let i=0;i<19;i++){
    const pt=(a,r)=>[Math.cos(a*pi/19)*r,h+Math.sin(a*pi/19)*r,6.68];
    const R=i===9?3.13:2.86;
    b.quad(pt(i,r),pt(i,R),pt(i+.98,R),pt(i+.98,r),rgb(i%2?limestone:ivory));
   }
   b.box(0,5.99,6.52,2.98,.88,.22,shadow);
   b.box(0,6.06,6.65,2.84,.77,.1,ivory);
   for(let i=0;i<3;i++)b.box(0,6.22+.19*i,6.71,i===1?2.16:1.55,.045,.02,shadow);
  });
  for(const s of sides){
   const x=s*4.32;
   for(let j=0;j<4;j++)b.box(x,-.57+j*.36,8.12,2.52-.26*j,.36,3.26-.26*j,j%2?sand:limestone);
   b.box(x,.83,8,1.1,.38,1.44,shadow);
   b.tube(x,[[6.98,.04,1.21],[7.2,.37,1.3],[7.39,.38,1.34],[7.42,.3,1.35],[9.41,.2,1.88],[9.46,.26,1.9],[9.63,.26,1.95],[9.63,.16,1.95],[9.34,.12,1.87]],14,iron);
  }
  for(let j=-13;j<=13;j++){
   const x=j*.177;
   b.box(x,-.35,6.14,.047,h+.35+Math.sqrt(r*r-x*x),.065,iron);
  }
  for(let i=0;i<7;i++)b.box(0,.27+i*.49,6.19,4.7,.054,.075,iron);
  arc(b,0,h,6.18,2.29,.125,.12,iron,24);
  cross(b,0,1.62,6.3,1.18);
 }
 return b.build();
}

export function port(low){
 const b=new Kit(),blue='#23678e',window='#356785',white='#fbf9ed',trim='#aac9ce';
 b.box(0,-3.6,0,30.85,3.76,17.4,'#aaa9a1');
 b.box(0,.16,0,30.85,3.08,17.4,ivory);
 b.box(0,3.24,0,31.12,.34,17.84,trim);
 b.box(0,3.58,0,30.9,4.97,17.52,white);
 b.box(0,8.55,0,31.45,.32,18.16,trim);
 b.box(0,8.87,0,31.08,.12,17.8,'#929fa6');
 b.box(0,8.96,0,6.94,8.57,6.78,white);
 b.box(0,17.53,0,7.39,.31,7.2,trim);
 for(const s of sides)b.turn(s<0?pi:0,()=>{
  b.box(0,3.72,8.78,21.8,4.45,.14,window);
  b.box(0,3.17,9.43,30.94,.26,1.58,white);
  for(let j=0;j<3;j++)b.box(0,9.29+j*2.65,3.42,5.95,2.02,.12,glass,{glow:j===0?1:0});
  if(low)return;
  for(let j=-9;j<=9;j++){
   b.box(j*1.21,3.61,8.92,j%3===0?.19:.094,4.86,.22,white);
   if(j%2===0)b.box(j*1.21,3.92,8.87,1.08,2.4,.08,'#46708a',{glow:1});
  }
  for(let j=-5;j<=5;j++)b.box(j*2.78,.41,8.75,2.04,2.17,.16,glass,{glow:j%3===0?1:0});
  for(const k of sides){
   b.box(k*12.98,3.89,8.79,1.86,4.1,.15,glass);
   b.box(k*1.04,9.13,3.54,.48,7.58,.27,white);
   for(let i=0;i<3;i++)b.box(k*3.5,9.31+i*2.65,0,.12,2,4.73,window);
   for(let j=-2;j<=2;j++)b.box(k*15.51,4.03,j*3.1,.14,3.91,2.09,window);
  }
  b.box(0,6.36,8.95,30.87,.15,.19,white);
  for(let i=0;i<3;i++)b.box(0,3.62+i*.37,10.16,30.8,.07,.07,blue);
  for(let i=-10;i<=10;i++)b.box(i*1.52,3.41,10.16,.064,.99,.064,blue);
  // Rooftop lettering, drawn with strokes so file:// needs no fonts.
  if(s<0)return;
  const A=[[0,0,.48,1],[.48,1,.96,0],[.21,.43,.75,.43]];
  [A,[[0,0,0,1],[0,.5,.9,.5],[.9,0,.9,1]],A,[[0,0,0,1],[0,1,.9,1],[.9,1,.9,0]],A].forEach((letter,j)=>{
   const x=j*1.27-3;
   for(const [u,v,U,V] of letter)b.beam(x+u,17.93+v*1.21,x+U,17.93+V*1.21,3.3,.16,.17,blue);
  });
  b.box(0,17.84,3.3,6.3,.11,.14,blue);
 });
 if(!low){
  b.box(0,17.83,0,.1,6.6,.1,iron);
  for(let i=0;i<4;i++)b.box(0,18.12+i*.87,0,2.23-.43*i,.085,.12,'#c45b42');
  for(const s of sides)b.beam(s*1.51,17.84,0,22.26,0,.093,.09,'#b66a52');
  for(let j=0;j<14;j++)b.box(0,-3.18+j*.24,-13.21+.31*j,8,.28,.39,'#c7c2b9');
 }
 return b.build();
}

export function church(low){
 const b=new Kit(),teal='#62cdd1',roof='#37465d',edge='#222f49',frame='#fffdf2',n=low?10:24;
 const win=(x,z,y=1.77,r=.81,h=2.31,col=glass)=>{
  b.box(x,y,z,r*2,h,.16,col,{glow:col===glass?1:0});
  if(low)return;
  b.tube(x,[[z-.09,r,y+h],[z+.1,r,y+h],[z+.1,.01,y+h]],16,col);
  arc(b,x,y+h,z+.1,r+.085,.18,.27,frame);
  for(const s of sides)b.box(x+s*(r+.09),y,z+.09,.19,h,.24,frame);
  b.box(x,y-.16,z+.06,2*r+.64,.17,.48,roof);
  if(col===glass){
   b.box(x,y,z+.13,.088,h+r,.1,frame);
   for(let i=1;i<=3;i++)b.box(x,y+i*h/3,z+.14,2*r,.07,.11,frame);
  }
 };
 b.box(2,-1.45,0,18.95,2.34,17.36,'#b59267');
 b.box(2,.89,0,18.8,6.35,17.22,teal);
 b.box(2,7.24,0,19.36,.41,17.83,frame);
 b.box(2,7.65,0,19.96,4.7,18.35,roof,{tx:8.1,tz:8.36});
 for(const s of sides)b.turn(s<0?pi:0,()=>{
  for(let i=-2;i<=2;i++)win(2*s+3.46*i,8.64);
  for(const k of sides){
   b.box(s*2+k*9.05,.82,8.61,.71,6.48,.36,frame);
   b.box(s*2+k*9.05,6.65,8.68,.92,.35,.47,frame);
  }
  b.box(s*2,.76,8.65,18.94,.2,.29,ivory);
 });
 for(const s of sides)b.turn(s*pi/2,()=>{for(const t of sides)win(t*5.64,s===1?11.43:7.54)});
 b.lathe(2,0,[[10.63,2.86],[11.3,2.86],[11.4,2.55],[13.88,2.55],[14.13,2.91],[14.35,2.91]],frame,8);
 if(!low)for(let i=0;i<8;i++){
   const a=(i+.5)*pi/4;
   b.turn(a,()=>b.box(2*Math.cos(a),11.74,2.37+2*Math.sin(a),.62,1.77,.11,glass,{glow:1}));
 }
 const profile=[[14.35,2.35],[14.92,2.98],[15.68,3.17],[16.49,3.06],[17.31,2.59],[18.33,1.54],[19.17,.62],[19.76,.16]];
 b.lathe(2,0,profile,roof,n);
 if(!low)for(let i=0;i<8;i++){
  const a=i*pi/4;
  b.turn(a,()=>{for(let j=1;j<profile.length;j++){
    const [y,r]=profile[j-1],[Y,R]=profile[j];
    b.beam(2*Math.cos(a)+r+.03,y,2*Math.cos(a)+R+.03,Y,2*Math.sin(a),.085,.085,gold);
  }});
 }
 b.lathe(2,0,[[19.09,.77],[19.9,.2],[20.08,.32],[20.4,.1]],gold,12);
 cross(b,2,20.33,0,1.04);
 // Western entrance and open belfry
 b.box(-9,-1.46,0,5.17,2.24,5.84,'#bb9564');
 b.box(-9,.78,0,5.16,7.27,5.82,teal);
 b.box(-9,8.05,0,5.56,.36,6.22,roof);
 b.turn(-pi/2,()=>{
  win(0,11.61,.52,1.15,3.02,'#3b2a25');
  for(let i=0;i<7;i++)b.box(0,-.8+i*.19,13.66-i*.31,4.04,.23,.38,'#b78d6c');
  for(const s of sides){
   b.box(s*2.51,.75,11.56,.66,7.53,.39,frame);
   b.beam(s*2.91,6.01,0,7.92,11.83,.21,.39,roof);
   for(let j=0;j<3;j++)b.box(s*2.51,2.65+j*1.71,11.71,.86,.14,.43,roof);
  }
  cross(b,0,5.68,11.81,.59);
 });
 for(let i=0;i<4;i++){
  const a=i*pi/2,x=-9*Math.cos(a),z=2.55-9*Math.sin(a);
  b.turn(a,()=>{
   for(const s of [-1,0,1])if(!low)arc(b,x+1.64*s,10.33,z,.75,.24,.46,frame,10);
   for(const s of [-3,-1,1,3])b.box(x+s*.82,8.4,z,.39,2.08,.38,frame);
   b.box(x,10.99,z,5.46,.75,.44,teal);
   b.box(x,11.74,z+.21,5.79,1.51,.24,teal,{tx:2.88});
   if(!low){
    b.box(x,11.67,z+.4,.68,.082,.08,frame);
    b.box(x,11.36,z+.4,.08,.7,.08,frame);
   }
   for(const s of sides)b.beam(x+s*2.92,11.76,x,13.31,z+.19,.21,.56,roof);
  });
 }
 b.lathe(-9,0,[[8.74,.94],[9.03,.73],[10.22,.42],[10.37,.05]],'#74533c',10);
 b.lathe(-9,0,[[11.68,2.83],[12.32,2.71],[21.98,.16]],roof,8);
 if(!low)for(const s of sides)b.beam(-9+2.85*s,11.78,-9,22.26,0,.095,.1,edge);
 b.lathe(-9,0,[[21.97,.2],[22.38,.38],[22.69,.06]],gold,12);
 cross(b,-9,22.55,0,1.09);
 return b.build();
}
