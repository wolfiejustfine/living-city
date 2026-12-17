import {nearestOn,paths} from '../people/paths.js';
import {axis,west,east,spans} from '../landmarks/bridge.js';

// An illustrative string of lamps on the city side of the baked water boundary.
// Break at the cliff so the path follows the headland rather than its chord.
const bank=[
 [-1969,-187],[-1946,-41],[-1932,146],[-1927,215],[-1904,259],[-1749,454],
 [-1593,662],[-1578,754],[-1548,799],[-1510,828],[-1468,845],[-1401,846],
 [-1325,894],[-1140,1064],[-990,1236],[-758,1491],[-674,1580],[-608,1656]
];
export function promenade(){
  const points=[];
  let next=0;
  for(let i=1;i<bank.length;i++){
    const [x,z]=bank[i-1],dx=bank[i][0]-x,dz=bank[i][1]-z;
    const length=Math.hypot(dx,dz);
    for(;next<length;next+=29)points.push([x+dx*next/length,z+dz*next/length]);
    next-=length;
  }
  // Keep the entire paved width free of poles, including both bicycle lanes.
  const path=paths.find(p=>p.id==='amur');
  return points.map(([x,z])=>{
    const {dist,nx,nz}=nearestOn(path,x,z);
    if(dist>=2.8)return [x,z];
    const k=2.8/Math.max(.0001,dist);
    return [nx+(x-nx)*k,nz+(z-nz)*k];
  });
}
export function bridgeLights(){
  const points=[];
  for(let i=0;i<spans*4;i++){
    const x=west+(east-west)*i/(spans*4);
    points.push([x+1.17,68.12,axis(x)+5.26]);
  }
  return points;
}
// Fixed in world space. One channel, no new shadow maps or per-lamp draw calls.
export const extent=[-2480,-450,2560];
export function lightField(points,size){
  const [x0,z0,width]=extent, scale=size/width;
  const pixels=new Uint8Array(size*size);
  for(const [x,z,r=12,power=1] of points){
    const u=(x-x0)*scale-.5,v=(z-z0)*scale-.5,rad=r*scale;
    for(let j=Math.max(0,Math.floor(v-rad));j<=Math.min(size-1,v+rad);j++)
    for(let i=Math.max(0,Math.floor(u-rad));i<=Math.min(size-1,u+rad);i++){
      const d=((i-u)**2+(j-v)**2)/(rad*rad);
      if(d<1)pixels[j*size+i]=Math.min(255,pixels[j*size+i]+255*power*(1-d)**3);
    }
  }
  return pixels;
}
