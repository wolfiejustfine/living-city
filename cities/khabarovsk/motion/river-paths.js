import {CatmullRomCurve3,Vector3} from 'three';
import {measure,sample} from './paths.js';

// Local x,z metres. These are illustrative closed circuits, not navigation data.
const excursion=[
  [-1110,1360],[-1320,1090],[-1730,835],[-1990,535],[-2120,150],
  [-2230,-385],[-2420,-980],[-2780,-1530],[-2880,-1770],
  [-3000,-1800],[-3040,-1580],[-2600,-880],[-2400,-350],
  [-2300,210],[-2110,770],[-1800,1110],[-1290,1470],[-1110,1500]
];
const cargo=[
  [-1350,3150],[-1610,2100],[-1920,1450],[-2165,995],[-2390,340],
  [-2600,-400],[-2900,-1100],[-3230,-1800],[-3320,-2900],[-3490,-4000],
  [-3890,-4800],[-4230,-4940],[-4190,-4630],[-3810,-3680],[-3660,-2720],
  [-3530,-1800],[-3150,-1010],[-2725,-90],[-2480,470],[-2370,815],[-2080,1680],
  [-1790,2460],[-1660,3150],[-1510,3440],[-1340,3380]
];

export function circuit(kind){
  const anchors=kind==='ferry'?excursion:cargo;
  const curve=new CatmullRomCurve3(anchors.map(([x,z])=>new Vector3(x,0,z)),true);
  const path=measure(curve.getPoints(anchors.length*72).map(p=>p.toArray()));
  const length=path.at(-1)[3];
  function at(s){
    const [x,,z]=sample(path,(s%length+length)%length);
    return {x,z};
  }
  return {length,at};
}

// A calendar for the visual model. The real ice cover is not measured here.
export function iceFraction(ms){
  const d=new Date(ms+10*3600000);
  const m=d.getUTCMonth()+1,day=d.getUTCDate()+d.getUTCHours()/24;
  if(m===11)return Math.min(1,Math.max(0,(day-6)/16));
  if(m===4)return Math.min(1,Math.max(0,(29-day)/16));
  return m===12||m<4?1:0;
}

// Sample the actual water mesh. The terrain raster also contains islands,
// embankments and other details smoothed out by the water bake.
export function surface(cx,cz,p,indices){
  return (x,z)=>{
    const X=(x-cx)*16,Z=(z-cz)*16;
    for(let i=0;i<indices.length;i+=3){
      const a=4*indices[i],b=4*indices[i+1],c=4*indices[i+2];
      const bx=p[b]-p[a],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cz=p[c+2]-p[a+2];
      const dx=X-p[a],dz=Z-p[a+2],det=bx*cz-bz*cx;
      if(!det)continue;
      const u=(dx*cz-dz*cx)/det,v=(dz*bx-dx*bz)/det;
      if(u>=0&&v>=0&&u+v<=1)return ((1-u-v)*p[a+1]+u*p[b+1]+v*p[c+1])/16;
    }
  };
}
