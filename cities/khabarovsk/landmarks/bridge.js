import {Kit} from './kit.js';

export const slope=.2232,west=-6730,east=-4240,spans=20;
export const span=(east-west)*Math.hypot(1,slope)/spans;
export const axis=x=>-6268.85-(x+5108)*slope;
const mix=(a,b,t)=>a+(b-a)*Math.min(1,Math.max(0,t));

// All three moving paths use the same height profile as the deck under them.
// Blend into the existing approach ramps outside the steel spans.
export function deck(x,y,road){
  return road?mix(y,60.5,Math.min((x+6910)/180,(-4020-x)/220)):
    mix(y,48,Math.min((x+6745)/15,(-4221-x)/19));
}
export function railPoint([x,y,z]){
  if(x>=-6745&&x<=-4221&&Math.abs(z-axis(x))<9)y=deck(x,y,false);
  return [x,y,z];
}
export function grade(t,s){
  if(t.tx!==-6||t.ty!==6||!s.sp)return;
  const {sp:p,sa:a,si:indices}=s;
  for(let i=0;i<p.length;i+=4){
    const x=t.cx+p[i]/16,z=t.cz+p[i+2]/16;
    if(x< -6910||x> -4020||Math.abs(z-axis(x))>33)continue;
    if(a[i]===32||a[i]===35)p[i+1]=Math.round(16*deck(x,p[i+1]/16,a[i]===32));
  }
  // Remove the previous skirts within the replacement. Keep the paired
  // ribbon triangles in their original order for the road traffic sampler.
  let n=0;
  for(let k=0;k<indices.length;k+=3){
    const i=indices[k]*4,x=t.cx+p[i]/16,z=t.cz+p[i+2]/16;
    if(a[i]===38&&x> -6910&&x< -4020&&Math.abs(z-axis(x))<33)continue;
    for(let j=0;j<3;j++)indices[n++]=indices[k+j];
  }
  s.si=indices.subarray(0,n);
}

export function truss(){
  const b=new Kit(),steel='#72919a',beam='#aec3c4',dark='#405963';
  const w=span,L=-w/2;
  b.box(0,-1.25,0,w,1.17,17.33,dark);
  b.box(0,10.88,2.96,w,1.49,23.65,dark);
  b.box(0,12.37,-2.62,w,.04,11.89,'#6b7b80');
  for(const z of [-8.32,-3,2.66])b.box(0,12.41,z,w,.16,.17,beam);
  b.box(0,12.82,-8.32,w,.17,.13,beam);
  for(let i=0;i<24;i++)b.box(L+i*w/24,12.4,-8.32,.11,.63,.1,steel);
  for(const side of [-8.04,8.04]){
    b.box(0,-.8,side,w,1.21,.88,steel);
    b.box(0,10.43,side,w,1.12,.84,beam);
    for(let i=0;i<12;i++){
      const x=L+i*w/12,X=x+w/12;
      b.beam(x,i%2?10.94:0,X,i%2?0:10.94,side,.63,.54,beam);
      b.box(x,0,side,i%2?.28:.49,11,.4,steel);
      b.box(x,-.15,side,1.51,1.1,.69,steel);
    }
  }
  for(const s of [-1,1]){
    b.box(0,12.39,8.91+s*5.25,w,.55,.35,'#c7c7bc');
    b.box(0,13.24,8.91+s*5.25,w,.14,.12,beam);
    for(let i=0;i<24;i++)b.box(L+i*w/24,12.42,8.91+s*5.25,.12,.87,.13,beam);
  }
  for(let i=0;i<4;i++){
    const x=L+i*w/4;
    b.box(x,12.4,3.31,.18,7.93,.18,dark);
    b.beam(x,20.1,x,20.45,3.31,.18,.16,dark);
    b.box(x,20.3,4.27,.21,.17,2.13,dark);
    b.box(x,20.12,5.39,.38,.21,1.07,'#fff5cf',{glow:7});
  }
  b.box(L,-32,1.5,7.5,28.8,22.2,'#908c80',{tx:1.9,tz:2.4});
  b.box(L,-3.3,1.5,8,2,24.3,'#b7b3a5');
  b.box(L,-8,1.5,6.87,.53,21.14,'#77766d');
  return b.build();
}
