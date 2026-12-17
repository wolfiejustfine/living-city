import {Kit,ivory,glass,gold,stone,rgb} from './kit.js';

export function cliff(){
  const b=new Kit(),pink='#efd4c7';
  b.box(0,-6,0,15,14,12.6,ivory);
  // A low rocky plinth behind the promenade, with clusters of shrubs.
  b.lathe(0,2,[[-9,15.2],[-2.2,12.7],[.2,9.1],[.3,0]],'#988675',13);
  for(let i=0;i<18;i++){
    const t=i*.38,r=10.6+1.4*Math.cos(7*t),h=1.5+Math.sin(4*t);
    b.lathe(Math.cos(t)*r,2+Math.sin(t)*r,[[-3,1.05],[.16,1.62],[h,.96],[h+.44,0]],i%2?'#62793f':'#809552',7);
  }
  b.lathe(0,3.8,[[-8,7.3],[7.5,7.3],[7.62,7.85],[8,7.85],[8,0]],ivory,32);
  for(let i=-5;i<=5;i++)b.turn(i*Math.PI/13,()=>{
    for(const y of [.5,4.1])b.box(3.8*Math.sin(-i*Math.PI/13),y,7.3+3.8*Math.cos(i*Math.PI/13),.79,1.98,.14,glass,{glow:1});
  });
  for(let i=-15;i<=15;i++){
    const a=i*Math.PI/33;
    b.box(Math.sin(a)*7.5,8,Math.cos(a)*7.5+3.8,.14,1.12,.14,ivory);
  }
  b.lathe(0,3.8,[[9,7.63],[9.2,7.63],[9.2,7.26]],ivory,40);
  b.box(0,8,-2,13,3.83,8,pink).box(0,11.8,-1,15.2,.56,11.2,ivory);
  for(let i=-2;i<=2;i++){
    b.box(i*3.4,8,4,.65,4,.66,ivory);
    b.box(i*2.7,8.35,2.02,1.5,2.75,.14,glass,{glow:1});
  }
  b.box(.2,12,-1,5,8.1,4.9,pink).box(.2,19.5,-1,5.56,.53,5.56,ivory);
  for(const s of [-1,1]){
    b.box(.2+s*2.22,12,1.42,.4,7.77,.4,ivory);
    b.box(.2+s*2.22,12,-3.42,.4,7.77,.4,ivory);
  }
  b.window(.2,16.48,1.51,1.54,2.65);
  b.box(.2,16.2,1.89,2.37,.29,1.2,ivory);
  for(let i=-2;i<=2;i++)b.box(.2+i*.5,16.45,2.42,.08,.71,.08,glass);
  b.box(.2,17.1,2.42,2.16,.09,.1,glass);
  for(const s of [-1,1])b.turn(s*Math.PI/2,()=>b.clock(s,17.7,2.8,1));
  for(let i=0;i<4;i++)b.turn(i*Math.PI/2,()=>{
    for(let j=-1;j<=1;j++)b.box(j*2.15,20,2.26,.68,1.05,.64,ivory);
    b.box(0,20.78,2.26,4.4,.15,.13,glass);
  });
  return b.build();
}

export function station(){
  const b=new Kit(),wall='#e9b798',roof='#29744e',base='#974e41';
  function wing(x,width,h,depth,z,hip){
    b.box(x,-2,z,width,h+2,depth,wall);
    b.box(x,-1,z,width+.32,2.25,depth+.34,base);
    b.box(x,h-.41,z,width+.7,.59,depth+.65,ivory);
    b.box(x,h+.16,z,width+1,hip,depth+1,roof,{tx:Math.min(width*.4,hip*2),tz:depth-.75});
    b.box(x,h+hip+.13,z,width+1-Math.min(width*.4,hip*2),.28,1.9,'#469568');
    for(let i=-1;i<=1;i+=2)b.box(x+i*(width/2-.6),1,z,.84,h-1,depth+.48,ivory);
  }
  wing(0,133,10.4,16,0,4.4);
  wing(0,62,14.4,20,1,4.9);
  wing(0,19,17.6,24,2.5,6.6);
  for(const s of [-1,1])wing(58*s,16,12.1,17,0,4.3);
  for(const side of [0,Math.PI])b.turn(side,()=>{
    for(const sign of [-1,1]){
      for(let j=0;j<8;j++){
        const x=sign*(33.5+j*4.18),z=Math.abs(x)>50?8.6:8.1;
        b.window(x,1.4,z,2.46,4.28);
        b.window(x,6.8,z,1.92,2.54);
      }
      const z=side?9.11:11.11;
      for(let i=0;i<4;i++){
        b.window(sign*(12.42+4.75*i),1.41,z,3.63,5.18,.32);
        b.window(sign*(12.42+4.75*i),8.05,z,3.12,4.92,.34);
        b.window(sign*(12.42+4.75*i),14.7,z-2.27,1.44,1.96,.29);
      }
      b.box(sign*20.2,7,z,21,.36,.83,ivory);
    }
  });
  for(const s of [-1,1]){
    b.box(s*7.38,.83,14.68,2.14,16.17,.9,ivory);
    for(const y of [2.4,6.95,15.34,16.94])b.box(s*7.38,y,14.8,2.89,.51,1.17,ivory);
  }
  b.window(0,1.39,14.64,7.17,5.52,.47);
  for(let i=-1;i<=1;i++)b.window(i*3.14,8.33,14.66,2.53,4.88,.37);
  b.box(0,14.15,14.61,4.6,3.7,.67,wall);
  b.arch(0,17.7,15.05,2.17,.38,ivory,wall);
  b.clock(0,16.94,15.13,1.2);
  b.box(0,19.5,12.41,12.96,3,.54,'#235b43');
  b.sign('ВОКЗАЛ',19.85,12.76,.49,ivory);
  for(let i=0;i<8;i++)b.box(0,-.25,20-i*.71,16-i*.27,.42+i*.21,.82,stone);
  return b.build();
}

export function cathedral(){
  const b=new Kit(),wall='#e8dfcd',slate='#3b5363';
  function crown(x,z,y,k){
    const ring=(points,c)=>b.lathe(x,z,points.map(([h,r])=>[y+h*k,r*k]),c,32);
    ring([[0,8.3],[1,8.3],[2,7.7],[13,7.7],[14,8.45],[15,8.45],[15.4,7.82]],wall);
    ring([[13.45,8.61],[14.12,8.61]],slate);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      b.turn(a,()=>b.box(x*Math.cos(a)-z*Math.sin(a),y+3*k,x*Math.sin(a)+z*Math.cos(a)+7.63*k,1.54*k,8.55*k,.36*k,glass,{glow:1}));
    }
    ring([[15.35,7.78],[16,8.63],[19.4,9],[22.8,8.17],[25.5,6.03],[28,2.66],[30.4,1.2],[32.5,.87],[33,1.67],[34,1.89],[36,.7],[37,.21]],gold);
    b.box(x,y+36*k,z,.53*k,9*k,.53*k,gold);
    b.box(x-0.02,y+41.44*k,z,5.75*k,.55*k,.55*k,gold);
    b.box(x,y+43.61*k,z,2.92*k,.41*k,.53*k,gold);
    b.beam(x-1.6*k,y+39.34*k,x+1.6*k,y+38.43*k,z,.46*k,.51*k,gold);
  }
  b.box(0,-5,0,39,7,37,stone).box(0,2,0,32,35,32,wall);
  b.box(0,37,0,33,8,33,slate,{tx:17,tz:17});
  for(let i=0;i<4;i++)b.turn(i*Math.PI/2,()=>{
    b.box(0,2,16,16,32,3.6,wall).box(0,2,20,14,17,7.6,wall);
    b.arch(0,34,17.86,7.5,.66,ivory,wall,20);
    b.arch(0,34,17.96,6.48,.46,ivory,null,20);
    b.arch(0,19,23.91,6.52,.66,ivory,wall,20);
    for(let j=0;j<2;j++){
      const z=j?17.87:23.91,y=j?34:19,R=j?8:7;
      for(let k=0;k<16;k++){
        const pt=a=>[R*Math.cos(a),y+R*Math.sin(a),z];
        const p=pt(k*Math.PI/16),q=pt((k+1)*Math.PI/16);
        b.quad(p,q,[q[0],q[1],z-7],[p[0],p[1],z-7],rgb(slate));
      }
    }
    for(const s of [-1,1]){
      b.box(s*7.6,2,18,.9,32,.85,ivory);
      b.box(s*15.46,2,16,.91,35,.77,ivory);
      b.box(s*6.44,2,23.92,1.13,17,.76,ivory);
      for(const y of [5.2,22])b.window(s*11.52,y,16.14,2.52,10.84,.39);
      b.window(s*3.89,5,24,2.15,10.2,.28);
      b.arch(s*11.64,34.27,16.13,3.41,.4,ivory,wall);
    }
    b.window(0,3,24,3.62,13,.44);
    b.box(0,2,24.3,4.08,5,.25,'#553c2e');
    b.arch(0,31.61,18.05,2.31,.64,ivory,glass);
    b.box(0,29.52,17.98,4.55,2.1,.18,glass);
    for(let s=0;s<8;s++)b.box(0,-.51,24.5+s*.56,11,2.67-.29*s,.7,stone);
  });
  for(const x of [-11.4,11.4])for(const z of [-11.4,11.4])crown(x,z,36,.57);
  crown(0,0,42,1.16);
  return b.build();
}

export function arena(){
  const b=new Kit(),navy='#18487c',metal='#5c7895',blue='#2767b1';
  b.box(0,-4,0,116,21,155,ivory).box(0,16.9,0,117,1,156,metal);
  const height=x=>36.6-13.2*(x/51)**2;
  for(let i=0;i<34;i++){
    const x=-51+i*3,X=x+3,y=height(x),Y=height(X);
    b.quad([x,y,78],[X,Y,78],[X,Y,-78],[x,y,-78],rgb(i%2?metal:'#536e8a'));
    for(const z of [-78,78])b.beam(x,y,X,Y,z,.91,.72,ivory);
    for(const z of [-66,-34,0,34,66])b.beam(x,y+.24,X,Y+.24,z,.56,1.18,blue);
  }
  for(const s of [-1,1])b.box(s*50.7,17,0,.8,6.6,155.8,ivory);
  b.box(0,36.73,0,4,.75,155,navy);
  for(const side of [0,Math.PI])b.turn(side,()=>{
    b.box(0,5.43,77.57,116,3.55,.47,navy);
    for(let i=0;i<34;i++){
      const x=-51+i*3,X=x+3,y=height(x),Y=height(X);
      b.quad([x,17,77.6],[X,17,77.6],[X,Y,77.6],[x,y,77.6],rgb(ivory));
      b.beam(x,y-3,X,Y-3,77.8,1.61,.46,blue);
      b.beam(x,y-1.6,X,Y-1.6,77.8,.22,.52,stone);
    }
    for(const i of [-1,1]){
      for(let j=0;j<10;j++)for(const y of [1.71,9.78]){
        const x=i*(22+j*3.48);
        b.box(x,y,77.74,2.95,3.82,.3,glass,{glow:1});
        b.box(x,y+1.93,77.95,2.95,.16,.13,ivory);
      }
    }
    b.box(0,6.52,81.7,39,9.42,8.27,ivory);
    b.box(0,7.5,85.94,36.7,5.54,.41,glass,{glow:1});
    for(let j=-7;j<=7;j++)b.box(j*2.52,7,86.2,.43,6.27,.41,ivory);
    b.box(0,13.07,86,39,3.31,.86,navy);
    b.sign('ЕРОФЕЙ',13.36,86.56,.54,ivory);
    b.box(0,16.44,81.93,40.5,.75,10,metal);
    b.box(0,21,78.15,8.34,10.94,.76,navy);
    b.beam(-2.87,29.3,1.58,24.6,78.62,.49,.21,ivory);
    b.beam(2.87,29.3,-1.58,24.6,78.62,.49,.21,ivory);
    b.box(0,24.02,78.68,1.06,1.06,.21,'#e49343');
    b.box(0,5.97,86,44,1.32,10.74,stone);
    for(let k=-3;k<=3;k++)b.box(k*6,-1,88,1.31,7,1.31,ivory);
    for(let k=0;k<23;k++)b.box(0,-1,91.85+k*.62,14,8.32-k*.316,.75,stone);
  });
  for(const side of [-1,1])b.turn(side*Math.PI/2,()=>{
    b.box(0,6.1,58.13,155,3.62,.65,navy);
    for(let k=-19;k<=19;k++)for(const y of [1.76,10.86])
      b.box(k*3.92,y,58.17,3.42,3.75,.28,glass,{glow:1});
    b.box(0,-1,61.86,39,16.72,7.75,ivory).box(0,15.71,61.86,40,.75,8.51,metal);
    b.box(0,6.1,65.82,37,5.51,.28,glass,{glow:1});
  });
  return b.build();
}
