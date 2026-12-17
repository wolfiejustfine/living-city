import {Kit,ivory,glass,stone,rgb} from './kit.js';

const steel='#748fa2',navy='#254d78',red='#c63c42',lit={glow:1};
export function stadium(simple=false){
  const b=new Kit(),turf='#55884a',track='#bc6656';
  // A continuous oval plinth hides the large variations of the elevation grid.
  function oval(r,y,low,color){
    const edge=(i,h)=>[r*Math.sin(i*Math.PI/24),h,(r+34)*Math.cos(i*Math.PI/24)];
    for(let i=0;i<48;i++){
      const a=edge(i,y),c=edge(i+1,y);
      b.quad([0,y,0],a,c,[0,y,0],rgb(color));
      b.quad(edge(i,low),edge(i+1,low),c,a,rgb(stone));
    }
  }
  oval(69,0,-13,stone);
  oval(54,.015,-.2,track);
  oval(44,.06,-.2,turf);
  b.box(0,.07,0,70,.09,108,turf);
  for(const s of [-1,1]){
    b.box(s*70,-11,0,9,24,115,stone);
    b.box(s*70,13,0,9.3,1.3,116,ivory);
  }
  if(simple)return b.build();
  for(let i=-5;i<=5;i+=2)b.box(0,.16,i*9.5,68,.055,9.5,'#669951');
  const line=(x,z,w,d)=>b.box(x,.22,z,w,.06,d,ivory);
  line(0,0,68,.29);
  for(let i=0;i<36;i++)b.turn(i*Math.PI/18,()=>line(0,9.15,1.67,.29));
  for(const s of [-1,1]){
    line(s*34,0,.32,105);line(0,s*52.5,68,.31);line(0,s*36,40,.34);
    for(const t of [-1,1]){
      line(t*20,s*44.25,.31,16.5);
      b.box(t*3.65,.23,52.5*s,.22,2.44,.22,ivory);
      const x=s*59,z=t*74;
      b.box(x,-9,z,.92,38,.92,steel);
      b.box(x,29,z,10,5,1.2,navy);
      for(let k=-2;k<=2;k++)for(let j=0;j<2;j++)
        b.box(x+k*1.9,29.3+j*2.35,z,1.58,2,1.6,ivory,{glow:7});
    }
    b.box(0,2.63,52.5*s,7.53,.22,.22,ivory);
    // Seats along the straights, with aisles and a cantilevered canopy.
    for(let j=0;j<10;j++){
      const x=s*(52+j*1.42);
      b.box(x,-.1,0,2.2,1+j*.94,114,j<3?navy:j<5?ivory:red);
    }
    for(let i=-5;i<=5;i++){
      b.box(s*69,13,i*11,.66,6.6,.68,steel);
      b.box(s*61,19.5,i*11,21,.58,.49,steel);
    }
    b.box(s*61,20,0,22,.55,115,'#d7e4ea');
    for(let i=-8;i<=8;i++)b.turn(i*.085+(s===1?0:Math.PI),()=>{
      for(let j=0;j<4;j++)b.box(0,-.4,86+j*2.6,8.1,2.1+j*1.33,3,j===2?ivory:j>2?red:navy);
    });
  }
  return b.build();
}

export function platinum(simple=false){
  const b=new Kit(),roof='#b1c8d3';
  // Main hall faces the ponds. A link leads to the smaller practice rink.
  b.box(0,-7,26,94,26,91,ivory);
  b.box(0,-6,-27,62,18,19,steel).box(0,-5,-60,74,21,51,'#dfdfd5');
  for(let i=-8;i<8;i++){
    const p=(j,z)=>[j*6,19+10*(1-j*j/64),z];
    b.quad(p(i,-21),p(i,73),p(i+1,73),p(i+1,-21),rgb(roof));
    for(const z of [-20,72])b.quad([i*6,18,z],[(i+1)*6,18,z],p(i+1,z),p(i,z),rgb(navy));
    if(!simple)b.box(i*6,p(i,0)[1]-.12,26,.36,.38,94,steel);
  }
  if(!simple){
    for(let i=-8;i<8;i++){
      const pt=(j,y)=>[j*4,y,84-j*j*.2];
      b.quad(pt(i,-2),pt(i+1,-2),pt(i+1,17),pt(i,17),rgb('#4287ab'),0,1);
      const [x,,z]=pt(i,0);
      b.box(x,-3,z,.52,21,.6,ivory);
      b.quad([0,17,70],pt(i,17),pt(i+1,17),[0,17,70],rgb(steel));
      b.box(x,16.5,z,4.35,1.1,3.8,ivory);
    }
    for(let i=0;i<7;i++)b.box(0,-6,84+i*.7,50,5.6-i*.37,.8,stone);
    for(const s of [-1,1]){
      for(let j=-3;j<=3;j++)b.box(47*s,4,26+j*12,.5,10,8,navy,lit);
      b.box(37*s,7,-60,.5,4,47,glass,lit);
    }
    b.sign('ПЛАТИНУМ АРЕНА',20,72.7,.85,ivory);
  }
  return b.build();
}

export function terminal(simple=false){
  const b=new Kit();
  b.box(3,-6,-14,172,23,106,glass,lit);
  b.box(3,16,-14,175,2,117,ivory);
  for(const x of [-40,46]){
    b.box(x,18,-13,86,3,118,'#acbdc7',{tx:42});
    b.box(x,21,-13,.8,.4,118,steel);
  }
  if(!simple){
    for(let i=-11;i<=11;i++){
      const x=3+i*7.7;
      b.box(x,-4,-67.4,.51,21,.65,ivory);
      b.box(x,-4,39.3,.51,21,.65,ivory);
      if(i%2===0)for(const s of [-1,1])
        b.beam(x,1,x+s*6.7,16,-71,.8,.83,ivory);
    }
    for(const y of [5,10,15])b.box(3,y,-14,172.5,.51,106.8,steel);
    b.box(3,5,-70,158,.74,12,ivory);
    for(const x of [-103,-40,1,51,120]){
      b.box(x,6,56,4.3,4,32,steel);
      b.box(x,4,72,6,7,6,glass,lit);
      b.box(x,-2,67,1.1,9,1.1,steel);
      const t=Math.max(-74,Math.min(x,84));
      b.box((x+t)/2,6,39,Math.abs(x-t)+5,4.5,6,ivory);
    }
    b.turn(Math.PI,()=>b.sign('ХАБАРОВСК',18,71,.99,navy));
  }
  return b.build();
}
