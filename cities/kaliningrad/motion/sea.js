import {CatmullRomCurve3,Vector3} from 'three';
import {measure,sample} from './paths.js';
// Counterclockwise circuits in local X/Z, metres. Illustrative fairways.
export const routes={
 launch:[[810,88],[923,103],[990,112],[1019,85],[1017,25],[1017,-65],[1006,-111],[963,-131],[891,-147],[842,-174],[794,-207],[735,-238],[672,-259],[618,-273],[575,-250],[540,-208],[520,-159],[495,-97],[474,-30],[475,2],[510,30],[595,52],[697,70]],
 harbour:[[-1180,223],[-1360,195],[-1540,170],[-1595,156],[-1618,143],[-1624,125],[-1614,109],[-1595,103],[-1550,105],[-1380,148],[-1200,169],[-1000,195],[-912,188],[-863,188],[-845,194],[-840,210],[-847,225],[-863,231],[-901,230],[-1020,230]]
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
