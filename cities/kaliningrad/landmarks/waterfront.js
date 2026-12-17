import {Kit,rgb} from './kit.js';
const glass='#294356', pale='#ffe8c9', iron='#2b3d47', tile='#a7422d',timber='#683b2d',slate='#3c535e';
// Glazing is an outward facing plane with a separate material for night lighting.
function pane(b,x,y,z,w,h,lit=1,col=glass){
 const a=x-w/2,d=x+w/2;
 b.quad([a,y,z],[d,y,z],[d,y+h,z],[a,y+h,z],rgb(col),0,lit);
}
function arcade(b,x,y,z,w,h){
 const r=w/2,top=y+h-r,c=rgb(glass);
 pane(b,x,y,z,w,top-y);
 for(let i=0;i<8;i++){
   const p=i*Math.PI/8,q=p+Math.PI/8;
   b.quad([x+r*Math.cos(p),top+r*Math.sin(p),z],[x+r*Math.cos(q),top+r*Math.sin(q),z],
    [x+r*Math.cos(q),top-.01,z],[x+r*Math.cos(p),top-.01,z],c,0,1);
 }
 b.box(x,top-.24,z,.095,r,.12,pale);
 b.box(x,top-.12,z,w,.12,.12,pale);
}
export function exchange(){
 const b=new Kit(),sand='#ddb982',band='#ffdda5',ash='#a98764';
 b.box(0,-3,0,70,7.6,35,ash).box(0,4.6,0,69,7,34.4,sand)
  .box(0,11.6,1.3,68.7,6.6,24.5,sand).box(0,18.2,1.3,68.6,.6,24.5,ash)
  .box(0,18.5,1.3,43,4.95,21,sand).box(0,23.5,1.3,43.7,.45,21.8,band)
  .box(0,23.95,1.3,43,1.9,21,slate,{tx:4,tz:10.47});
 for(const [y,w,d,z] of [[.5,70.3,35.2,0],[4.3,70.8,35.6,0],[11.3,69.9,35,0],[17.7,69.9,25.4,1.3],[22.7,43.2,21.5,1.3]]){
  b.box(0,y,z,w,.39,d,band).box(0,y-.15,z,w-.25,.15,d-.22,ash);
 }
 for(const side of [0,Math.PI])b.turn(side,()=>{
  const shift=side?-1.3:1.3;
  for(let i=-9;i<=9;i++){
   const x=i*3.48;
   pane(b,x,1.1,17.54,1.25,2.1,0);
   arcade(b,x,5.25,17.24,2.62,5.19);
   b.box(x,5,17.23,2.8,.22,.33,band);
   b.box(x+1.66,4.66,17.25,.36,6.5,.4,band);
   if(Math.abs(i)<9)arcade(b,x,12.25,12.29+shift,1.75,4.53);
  }
  for(let i=-8;i<=8;i++){
   pane(b,i*2.35,19.1,10.54+shift,1.36,3.05);
   b.box(i*2.35+1.16,18.7,10.56+shift,.37,4.12,.36,band);
  }
  for(const x of [-33,33]){
   b.box(x,0,16.3,3.64,11.56,2.5,sand).box(x,11.56,16.3,3.91,.37,2.78,band);
   b.box(x,11.9,16.3,3,2.2,2,ash).box(x,14.1,16.3,3.2,.36,2.2,band);
  }
 });
 for(const s of [-1,1])b.turn(s*Math.PI/2,()=>{
  for(let j=-3;j<=3;j++){
    const x=j*2.9;
    pane(b,x,5,34.55,2.14,5.78);
    pane(b,x,12.25,34.42,2.14,4.59);
  }
  for(let j=-4;j<=4;j++){
    const x=j*2.9;
    b.box(x,4.7,34.81,.68,13.2,.68,band);
    for(const y of [5,10.7,12.05,17.2])b.box(x,y,34.85,.94,.33,.94,pale);
  }
  b.box(0,18,34.49,24.45,.64,1.4,band);
 });
 return b.build();
}
export function lighthouse(){
 const b=new Kit(),cream='#fff0d6';
 b.lathe(0,0,[[-2,4.8],[3.3,4.8],[3.55,4.35],[20.7,3.78],[22.2,4.6],[22.45,4.6],[22.46,.01]],cream,32);
 for(const y of [3.4,20.6,22.36,23.6])b.lathe(0,0,[[y,y===20.6?3.9:4.7],[y+.17,y===20.6?3.91:4.7]],iron,32);
 b.lathe(0,0,[[22.4,2.75],[26.5,2.75],[26.8,3.27],[27.52,3.05],[28.42,2.19],[29.1,.7],[29.5,.09]],slate,24);
 for(let i=0;i<20;i++)b.turn(i*Math.PI/10,()=>{
   b.box(0,22.34,4.56,.087,1.37,.087,iron);
   pane(b,0,23.25,2.77,.73,2.86,7,'#ffc980');
   if(i%2===0){
    b.box(0,0,4.76,1.64,2.52,.23,'#a24e38',{tx:.15});
    pane(b,0,.12,4.89,1.15,1.97);
   }
   if(i%4===0)for(let k=0;k<4;k++){
    const y=5.1+4*k,z=4.36-.135*k;
    b.box(0,y,z-.18,.88,1.96,.28,iron);
    pane(b,0,y+.18,z,.54,1.58);
   }
 });
 b.box(0,29,0,.17,2,.17,iron).box(0,30.77,0,.31,.25,.31,'#eb5d39',{glow:4});
 return b.build();
}
// A line of narrow gabled houses. +Z faces the waterfront.
function row(b,cx,cz,len,depth,h,count,col,frame=false){
 const u=len/count;
 b.box(cx,-2,cz,len,h+2,depth,col).box(cx,-1,cz,len+.08,1.66,depth+.07,timber);
 for(let j=0;j<count;j++){
  const x=cx-len/2+u*(j+.5),roof=j%2?'#bd5335':tile,rise=Math.min(5.8,u*.57);
  b.box(x,h,cz,u,rise-.26,depth,col,{tx:u/2-.025});
  for(const s of [-1,1])b.beam(x,h+rise+.13,x+s*(u/2+.24),h+.05,cz,.31,depth+.67,roof);
  for(const s of [-1,1])b.turn(s>0?0:Math.PI,()=>{
    const z=s*cz+depth/2,xx=s*x;
    pane(b,xx,h+.52,z+.05,1.18,1.65);
    const floors=Math.round(h/3.5),step=h/floors,cols=Math.max(2,Math.round(u/3.22));
    for(let i=0;i<floors;i++){
     if(frame||!i)b.box(xx,i*step+.36,z,u,.2,.29,frame?timber:pale);
     for(let k=0;k<cols;k++){
      const wx=xx+u*((k+.5)/cols-.5),y=i*step+.99;
      pane(b,wx,y,z+.04,i?1.35:1.91,i?1.86:2.17,(i+j+k)%4?1:0);
      b.box(wx,y-.12,z+.08,i?1.56:2,.15,.23,pale);
     }
    }
    if(frame){
      for(const d of [-1,1]){
       b.box(xx+d*(u/2-.15),0,z,.23,h,.29,timber);
       b.beam(xx+d*(u/2-.28),h+.18,xx+d*1.1,h+rise*.6,z+.08,.22,.22,timber);
      }
      b.box(xx,h,z,u,.29,.26,timber);
    }
  });
 }
}
export function houses(key){
 const b=new Kit();
 if(key==='north')row(b,0,0,20,12.8,10.1,2,'#e9b08a',true);
 if(key==='gable')row(b,0,0,17.1,13,10.4,2,'#f8deb4',true);
 if(key==='terminal')row(b,0,0,29.3,13.3,10.2,4,'#eed0a3',true);
 if(key==='skipper')row(b,0,0,22.34,12.55,13.6,3,'#fff0cc',true);
 if(key==='hotel'){
   row(b,-59.6,-4.7,11.4,15.92,19.4,1,'#e59e82');
   row(b,-41.7,-3.5,24.1,18.7,20.5,2,'#f7d8ac');
   row(b,-17.9,-2.05,23.25,21.45,19.4,2,'#eee4c6');
   b.box(.65,1.5,-3.72,14.15,10.7,3.6,glass,{glow:1});
   row(b,28,-.48,40.5,24.6,20.5,4,'#ecd3a6');
   for(let j=0;j<3;j++)row(b,12.85+j*10.13,10.88+j*1.54,10,3.8+j*3,19.55,1,j%2?'#f7ddb7':'#dfa487');
   b.box(43.38,-1.5,14.55,9.25,21.8,5.73,'#f9ddaf');
   b.turn(Math.PI/2,()=>{
    for(let i=0;i<6;i++)for(let j=0;j<7;j++){
     pane(b,-10.85+j*3.48,1+i*3.4,48.33,1.49,2.1,(i+j)%3?1:0);
    }
   });
   b.lathe(43.6,19.1,[[-1,4.2],[21,4.2],[22,4.75],[24,4.05],[25,4.4],[27,3.4],[28.5,1.8],[29,.05]],slate,12);
   b.lathe(43.6,19.1,[[0,4.3],[21,4.3],[21.4,4.57],[21.5,4.25],[25,4.25]],'#fbe5be',12);
   for(let j=0;j<12;j++){
    const a=j*Math.PI/6,x=43.6*Math.cos(a)-19.1*Math.sin(a),z=19.1*Math.cos(a)+43.6*Math.sin(a);
    b.turn(a,()=>{
      for(let f=0;f<7;f++)pane(b,x,1.05+f*3.47,z+4.34,1.34,2.16);
    });
   }
   b.box(43.6,28.6,19.1,.15,3.54,.15,iron);
 }
 return b.build();
}
