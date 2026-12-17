import {Kit,ivory,glass,gold,stone} from './kit.js';

const blue='#347ab2',brick='#bd5238',slate='#486273',bronze='#596055';
const lit={glow:1};

// The blue tent and five gilded cupolas distinguish this church from Glory Square.
export function assumption(simple=false){
  const b=new Kit();
  b.box(0,-4,0,20,6,21,stone).box(0,2,0,19,15,20,brick);
  b.box(0,17,0,20,4,21,blue,{tx:4,tz:4});
  function spire(x,z,y,r){
    b.lathe(x,z,[[y,r],[y+1.55*r,r],[y+1.65*r,r*1.08],[y+1.7*r,0]],brick,8);
    b.lathe(x,z,[[y+1.4*r,r*1.17],[y+3.45*r,r*.32]],blue,8);
    const top=y+3.45*r;
    b.lathe(x,z,[[top,.35*r],[top+r*.35,.56*r],[top+r*.61,.5*r],[top+r*.86,.26*r],[top+1.28*r,0]],gold,simple?8:16);
    if(simple)return;
    const h=top+1.1*r;
    b.box(x,h,z,.16,.66*r,.16,gold).box(x,h+.41*r,z,.46*r,.16,.16,gold);
    b.lathe(x,z,[[y+1.27*r,r],[y+1.34*r,r*1.09],[y+1.43*r,r*1.09]],ivory,8);
    if(x===0)for(let i=0;i<8;i++)b.turn((i+.5)*Math.PI/4,()=>b.window(0,y+.24*r,r*.93,1.3,4));
  }
  spire(0,0,19,5.25);
  for(const s of [-1,1])for(const t of [-1,1])spire(s*7,t*7.7,16,2.52);
  if(!simple)for(let i=0;i<4;i++)b.turn(i*Math.PI/2,()=>{
    b.box(0,1.8,9.25,10,16.3,4.2,brick);
    for(const y of [2,8,16.9])b.box(0,y,9.48,19.5,.4,1.6,ivory);
    b.arch(0,17.1,11.38,4.77,.52,ivory,brick);
    b.arch(0,16.9,11.5,3.8,.26,ivory);
    for(let k=-1;k<=1;k++)b.window(k*2.39,9.5,11.46,1.45,7-Math.abs(k)*1.3);
    for(const s of [-1,1]){
      b.box(s*4.8,1.8,11.36,.6,15.4,.6,ivory);
      b.window(s*7,9.5,10.38,1.35,5.4);
      b.window(s*7,3.1,10.38,1.4,3.5);
    }
    b.box(0,1.8,11.48,4.2,4.1,.4,'#65372c');
    b.arch(0,5.9,11.7,2.1,.4,ivory,'#71452c');
    for(let j=0;j<7;j++)b.box(0,-1,12+j*.42,6+j*.4,3-j*.26,.55,stone);
  });
  return b.build();
}

export function museum(simple=false){
  const b=new Kit(),wall='#b55639',trim='#ffe1b3';
  // West exhibition wing, glazed link and the older east wing on the slope.
  for(const [x,z,w,d,y,h] of [[-19,6,39,26,-4,11],[5,11,13,12,-1,10],[25,-.2,28,38,2,16]]){
    b.box(x,-8,z,w,8+h,d,wall).box(x,h,z,w+1,.72,d+1,trim);
    b.box(x,h+.65,z,w+1.2,3,d+1.2,slate,{tx:w*.2,tz:d*.46});
    if(simple)continue;
    b.box(x,-8.1,z,w+.45,9+y,d+.45,'#856659');
    for(const s of [-1,1]){
      const face=z+s*d/2;
      for(let j=-Math.floor(w/8);j<=w/8;j++)for(const a of [y+2,y+7.7]){
        if(s===1)b.window(x+j*3.6,a,face+.08,1.65,3.7);
        else b.box(x+j*3.6,a,face,1.7,3.6,.18,glass,lit);
      }
      for(let i=0;i<Math.floor(d/4);i++)for(const a of [y+2,y+7.7])
        b.box(x+s*w/2,a,z-d/2+2+i*4,.2,3.6,1.8,glass,lit);
      b.box(x+s*(w/2-.65),y,face,1.2,h-y,.82,trim);
    }
    b.box(x,y+6.6,z,w+.6,.32,d+.6,trim);
  }
  if(!simple){
    for(const x of [15,25,35]){
      b.box(x,3,19.1,5,14,2,wall).box(x,16.7,19,5.7,.45,2.6,trim);
      b.arch(x,17,20.22,2.45,.31,trim,wall);
      b.window(x,10.1,20.19,2.15,4.96);
      b.window(x,4,20.19,2.22,4.14);
    }
    b.box(25,2,20.6,3,5,.44,'#532f26').box(25,7,21.7,5,.45,3.1,slate);
    for(let i=0;i<5;i++)b.box(25,-3,21+i*.53,6,5.5-i*.25,.56,stone);
  }
  return b.build();
}

export function monument(simple=false){
  const b=new Kit(),rock='#966655';
  for(let i=0;i<4;i++)b.box(0,-1+i*.5,0,9-i,.6,9-i,stone);
  b.box(0,1,0,5,1.4,5,rock).box(0,2.4,0,4.3,7.8,4.3,rock,{tx:.85,tz:.85});
  b.box(0,10.2,0,3.22,.58,3.22,rock).box(0,10.78,0,2.6,.5,2.6,bronze);
  b.lathe(0,0,[[11.27,1.08],[11.54,.99],[11.55,0]],bronze,9);
  for(const s of [-1,1])b.box(s*.35,11.5,s*.16,.49,2.16,.52,bronze);
  b.box(0,12.48,-.22,1.68,1.88,1.06,bronze,{tx:.29,tz:.12});
  b.box(0,14.18,0,1.08,1.25,.78,bronze,{tx:-.19});
  b.lathe(0,0,[[15.4,.18],[15.6,.32],[16.16,.35],[16.36,.2],[16.37,0]],bronze,9);
  if(!simple){
    b.beam(-.6,15.23,-.81,14.42,0,.4,.49,bronze);
    b.beam(-.81,14.42,-.22,14.15,.42,.33,.51,bronze);
    b.beam(.61,15.23,.9,13.61,0,.39,.45,bronze);
    b.box(.92,11.52,.1,.09,2.25,.09,bronze);
    for(let i=0;i<4;i++)b.turn(i*Math.PI/2,()=>{
      b.box(0,3.5,2,2.57,2.77,.2,bronze,{dz:-.29});
      for(let j=0;j<6;j++)b.box(0,4+j*.28,2.22-j*.032,1.73,.049,.18,gold);
      b.box(0,.84,3.1,1,.22,.33,ivory,{glow:7});
    });
  }
  return b.build();
}

function glazing(b,w,depth,bottom,height,n){
  b.box(0,bottom,depth,w,height,.45,glass,lit);
  for(let j=0;j<=n;j++)b.box((j/n-.5)*w,bottom,depth+.3,.31,height,.46,ivory);
}
export function quay(simple=false){
  const b=new Kit();
  b.box(0,-5,0,48,6,17,stone).box(0,1,0,46,8,15,ivory);
  b.box(0,9,0,49,.56,18,slate).box(0,9.5,0,45,.4,15,ivory);
  if(!simple){
    for(let i=0;i<2;i++)b.turn(i*Math.PI,()=>{
      for(const y of [1.32,5.6])glazing(b,44,7.65,y,2.95,16);
      b.box(0,4.6,8.5,48,.65,4.3,ivory);
      for(let j=-5;j<=5;j++)b.box(j*4.3,.65,10,.39,4.1,.39,ivory);
    });
    b.sign('ВОКЗАЛ',8.95,9.54,.39,ivory);
    b.box(0,8.68,9.21,11,2.49,.18,slate);
    for(let j=0;j<5;j++)b.box(0,-2,9+j*.63,32,3.1-j*.21,.65,stone);
  }
  return b.build();
}

export function government(simple=false){
  const b=new Kit(),sand='#ede0c5';
  b.box(0,-5,0,59,39,11.7,sand).box(0,34,0,60,.85,12.6,ivory);
  b.box(0,34.8,-1,28,2.4,8,stone);
  if(!simple){
    for(let i=0;i<2;i++)b.turn(Math.PI*i,()=>{
      for(let f=0;f<10;f++)glazing(b,55,5.94,1.4+3.26*f,1.95,19);
      b.box(0,.4,6.32,6.5,32.85,1.1,sand);
      b.box(0,4.18,8,15,.74,6,stone);
      b.box(0,0,6.8,10,4,.65,glass,lit);
      b.box(0,28.1,7,2.4,2.85,.32,gold);
    });
    b.box(0,36,0,.18,7,.18,slate);
    ['#d73335','#2d599c',ivory].forEach((col,i)=>b.box(1.7,40.9+i*.7,0,3.4,.7,.12,col));
  }
  return b.build();
}

// Offsets and relative heights on the two flanks of the sloping square.
const bowls=[[0,0,0,11],...[-1,1].flatMap(s=>[-58,-32,32,58].map((x,i)=>
  [x,s*32,(s<0?[.8,.35,1,2.55]:[-1,-1.2,1.6,4.2])[i],3]))];
export function square(simple=false){
  const b=new Kit();
  for(const [x,z,y,r] of bowls){
    b.lathe(x,z,[[y-3,r+1],[y+.1,r+1],[y+.57,r+.4],[y+.57,r],[y+.36,r],[y+.36,0]],stone,simple?8:24);
    b.lathe(x,z,[[y+.4,r],[y+.4,0]],'#50aac3',simple?8:24);
    if(!simple)b.lathe(x,z,[[y+.38,r*.25],[y+1,r*.18],[y+1,0]],ivory,12);
  }
  if(!simple){
    for(let i=0;i<4;i++)b.turn(Math.PI*i/2,()=>{
      for(let k=-1;k<=1;k++)b.box(k*12,-2,17,10,2.31,4,'#74974b');
      for(let j=-6;j<=6;j++)b.box(j*2.93,.32,17,2.25,.3,.85,j%2?'#f78763':'#ffce61');
    });
  }
  return b.build();
}
export function jets(){
  const b=new Kit();
  for(const [x,z,y,r] of bowls){
    b.lathe(x,z,[[y+.55,r*.117],[y+1+r*.52,.14],[y+1.15+r*.52,0]],'#c1edff',8);
    const n=r>5?16:6;
    for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n;
      for(let j=0;j<5;j++){
        const point=k=>{
          const t=k/5,d=r*(.19+.65*t);
          return [x+Math.cos(a)*d,y+.53+r*(.9*t*(1-t)+.11*(1-t)),z+Math.sin(a)*d];
        };
        const p=point(j),q=point(j+1),shift=([u,v,w])=>[u-.17*Math.sin(a),v,w+.17*Math.cos(a)];
        b.quad(p,shift(p),shift(q),q,[.52,.88,1],0,7);
      }
    }
  }
  return b.build();
}
