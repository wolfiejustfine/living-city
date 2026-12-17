import {CatmullRomCurve3,Vector3} from 'three';
import {measure,sample} from './paths.js';
// Counterclockwise circuits in local X/Z, metres. Illustrative fairways.
export const routes={
 ferry:[[-1520,-957],[-1970,-960],[-2280,-863],[-2390,-944],[-2280,-1090],[-1920,-1145],[-1520,-1130],[-1020,-1060],[-650,-959],[-530,-875],[-650,-832],[-1100,-908]],
 container:[[-581,4185],[-1090,4020],[-1980,3750],[-2700,3560],[-3050,3300],[-2820,3040],[-2200,3190],[-1200,3590],[-600,3900],[80,4030],[1080,4260],[2100,4500],[2480,4850],[2100,5060],[1100,4760],[180,4400]]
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
