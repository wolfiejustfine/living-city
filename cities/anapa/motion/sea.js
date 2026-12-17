import {CatmullRomCurve3,Vector3} from 'three';
import {measure,sample} from './paths.js';
// Counterclockwise circuits in local X/Z, metres. Illustrative fairways.
export const routes={
 launch:[[-1210,3510],[-1110,3320],[-940,3240],[-806,3430],[-680,3640],[-480,3520],[-647,3130],[-940,2870],[-1360,3000],[-1570,3470],[-1440,3610]],
 sail:[[-2150,4910],[-2040,4450],[-2050,3900],[-1820,3320],[-1570,2800],[-940,2370],[-670,1930],[-1350,1800],[-2080,2450],[-2720,3890],[-2740,5230],[-1810,6200],[-1420,5940],[-1930,5370]]
};
export function seaLine(id){
 const curve=new CatmullRomCurve3(routes[id].map(([x,z])=>new Vector3(x,0,z)),true);
 const path=measure(curve.getPoints(768).map(p=>p.toArray()));
 const length=path.at(-1)[3];
 const point=s=>sample(path,((s%length)+length)%length);
 function at(s){
  const [x,,z]=point(s),[a,,b]=point(s-3),[u,,v]=point(s+3);
  const d=Math.hypot(u-a,v-b);
  return {x,z,dx:(u-a)/d,dz:(v-b)/d};
 }
 return {path,length,at};
}
