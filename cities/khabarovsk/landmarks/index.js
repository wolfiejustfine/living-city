import {Color,Group,Matrix4,Raycaster} from 'three';
import {Batch} from '../../../web/src/live/models.ts';
import {arena,cathedral,cliff,station} from './buildings.js';
import {axis,west,east,slope,spans,truss} from './bridge.js';
import {rad} from './kit.js';

// Origins are on the baked footprints, not the camera targets in city.json.
export const sites=[
  {name:'Амурский утёс',width:44,model:cliff,x:-1505,y:43,z:816,yaw:-36,w:11,d:12,lift:11,
    note:'Со стороны Амура видны полукруглый фасад, открытая терраса и башня с балконом.'},
  {name:'Вокзал Хабаровск-1',width:164,model:station,x:201.5,y:98.5,z:-1849.6,yaw:-19.1,w:78,d:23,lift:10,
    note:'Со стороны площади видны часы и арочные окна. За зданием проходит пассажирский поезд.'},
  {name:'Спасо-Преображенский собор',width:90,model:cathedral,x:-206.4,y:71,z:1548,yaw:-43.6,w:27,d:26,lift:42,
    note:'Собор на площади Славы. Вокруг центрального купола расположены ещё четыре малых купола.'},
  {name:'Арена «Ерофей»',width:244,model:arena,x:2266.7,y:33.25,z:5386.5,yaw:60.2,w:70,d:89,lift:17,
    note:'Крытая арена для хоккея с мячом. Поверните камеру, чтобы увидеть дугу кровли со стороны входа.'}
];
const bridge={name:'Хабаровский мост',note:'По нижнему ярусу идут поезда, по верхнему — автомобили. Для встречи поездов откройте «Движение».'};

export function replaceFootprints(tile,s){
  const reach=tile.kind==='l'?2160:660;
  const near=sites.filter(a=>Math.abs(tile.cx-a.x)<reach&&Math.abs(tile.cz-a.z)<reach);
  if(!near.length)return;
  const {p,i}=s;
  for(const a of near){
    const c=Math.cos(rad(a.yaw)),sn=Math.sin(rad(a.yaw));
    let n=0;
    for(let k=0;k<s.i.length;k+=3){
      const A=4*i[k],B=4*i[k+1],C=4*i[k+2];
      const x=tile.cx-a.x+(p[A]+p[B]+p[C])/48,z=tile.cz-a.z+(p[A+2]+p[B+2]+p[C+2])/48;
      if(Math.abs(x*c-z*sn)<a.w&&Math.abs(x*sn+z*c)<a.d)continue;
      i[n++]=i[k];i[n++]=i[k+1];i[n++]=i[k+2];
    }
    s.i=i.subarray(0,n);
  }
}

export function landmarks(en){
  en.city.onBuildingTile=replaceFootprints;
  const objects=[],group=new Group(),mat=new Matrix4(),white=new Color('#ffffff');
  en.scene.add(group);
  function put(geo,site,poses){
    // Keep windows and beacons emissive. Floodlights tint only opaque surfaces.
    const glow=geo.getAttribute('glow');
    for(let i=0;i<glow.count;i++)if(glow.getX(i)===0)glow.setX(i,site===bridge?9:8);
    const batch=new Batch(geo,false,group,obj=>en.casters.push(obj),poses.length);
    for(const {x,y,z,yaw} of poses)batch.add(mat.makeRotationY(rad(yaw)).setPosition(x,y,z),white,.5,0);
    batch.flush();
    const mesh=batch.mesh;
    mesh.frustumCulled=true;
    mesh.computeBoundingSphere();
    mesh.userData.site=site;
    objects.push(mesh);
  }
  for(const a of sites)put(a.model(),a,[a]);
  put(truss(),bridge,Array.from({length:spans},(_,i)=>{
    const x=west+(east-west)*(i+.5)/spans;
    return {x,y:48,z:axis(x),yaw:Math.atan(slope)*180/Math.PI};
  }));
  // Avoid centring the camera on the pavement under a tall landmark.
  en.rig.focusHeight=p=>{
    if(p.dist>3500)return;
    const ground=en.city.height(p.x,p.z);
    const blend=(distance,r,target)=>ground+(target-ground)*Math.min(1,Math.max(0,1.55-distance/r));
    if(p.x>west&&p.x<east&&Math.abs(p.z-axis(p.x))<140)
      return blend(Math.abs(p.z-axis(p.x)),90,54);
    for(const a of sites){
      const d=Math.hypot(p.x-a.x,p.z-a.z),r=Math.max(a.w,44);
      if(d<1.6*r)return blend(d,r,a.y+a.lift);
    }
  };
  const raycaster=new Raycaster();
  return ray=>{
    raycaster.ray.copy(ray);
    const hit=raycaster.intersectObjects(objects,false)[0];
    return hit&&{...hit.object.userData.site,distance:hit.distance};
  };
}
