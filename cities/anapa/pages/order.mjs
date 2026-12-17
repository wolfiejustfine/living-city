import {farVisible} from './visibility.js';
import {Frustum,PerspectiveCamera,Sphere,Matrix4,Vector3} from 'three';

// Pack tiles visible together in the opening view next to one another.
// Used only by the exporter. Runtime selection remains the engine's job.
function opening({x,z,dist,az,tilt},aspect){
 const camera=new PerspectiveCamera(20,aspect,Math.max(8,dist*.12),Math.max(16000,dist*5+12000));
 const a=az*Math.PI/180,t=tilt*Math.PI/180;
 camera.position.set(x-dist*Math.sin(a)*Math.cos(t),10+dist*Math.sin(t),z+dist*Math.cos(a)*Math.cos(t));
 camera.lookAt(x,10,z);camera.updateMatrixWorld();
 const frustum=new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 return (centre,radius)=>frustum.intersectsSphere(new Sphere(centre,radius))&&(radius!==3000||farVisible(frustum,centre.x,centre.z));
}
export function order(view){
 const phone=opening(view.openPhone,.48),wide=opening(view.open,1.78);
 return key=>{
  const [x,y]=key.slice(2,-4).split('_').map(Number),far='fl'.includes(key[0]),unit=far?4000:1000;
  const centre=new Vector3((x+.5)*unit,60,-(y+.5)*unit);
  const radius=far?3000:800;
  const band=phone(centre,radius)?0:phone(centre,900)?1:wide(centre,radius)?2:3;
  return [band,key[0]==='b'?1:0,Math.floor(y/4),Math.floor(x/4),y,x];
 };
}
