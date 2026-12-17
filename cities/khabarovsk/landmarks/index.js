import {Color,Group,Matrix4,Raycaster} from 'three';
import {Batch} from '../../../web/src/live/models.ts';
import {arena,cathedral,cliff,station} from './buildings.js';
import {axis,west,east,slope,spans,truss} from './bridge.js';
import {rad} from './kit.js';

import {assumption,museum,monument,quay,square,government,jets} from './central.js';
import {stadium,platinum,terminal} from './venues.js';

// Origins are on the baked footprints, not the camera targets in city.json.
export const sites=[
  {name:'Стадион имени Ленина',id:'stadium',width:246,model:stadium,x:-1736.8,y:48,z:121.3,yaw:0.73,w:77,d:106,lift:5,
    note:'Стадион стоит у Амура. С верхних рядов трибун можно проследить изгиб набережной до утёса.'},
  {name:'Памятник Муравьёву-Амурскому',id:'monument',width:16,model:monument,x:-1497,y:51,z:785,yaw:-61,w:5,d:5,lift:8,overlay:true,close:92,
    note:'Бронзовая фигура на высоком постаменте обращена к Амуру. Рядом, чуть ниже по склону, стоит здание утёса.'},
  {name:'Гродековский музей',id:'museum',width:103,model:museum,x:-1421.1,y:62,z:739.6,yaw:-21.5,w:40.2,d:20.3,lift:7,
    note:'У здания на Шевченко, 11 хорошо виден перепад высот между улицей и берегом. Обратите внимание на кирпичные фасады и арочные окна.'},
  {name:'Успенский собор',id:'assumption',width:45,model:assumption,x:-995,y:71.5,z:785.2,yaw:-48.59,w:13.2,d:12,lift:21,
    note:'Голубые шатры и золотые купола отмечают начало улицы Муравьёва-Амурского у Соборной площади.'},
  {name:'Речной вокзал',id:'quay',width:60,model:quay,x:-877.9,y:44,z:1211.3,yaw:-120.4,w:24.5,d:9.2,lift:5,
    note:'Здание речного вокзала вытянуто вдоль берега. Здесь показан условный облик до обновления фасада. Расписание рейсов на карте не отображается.'},
  {name:'Площадь Ленина',id:'square',width:170,model:square,x:142,y:84,z:-24,yaw:44,w:70,d:41,lift:2,overlay:true,
    note:'Большая чаша в центре и восемь малых фонтанов по сторонам. В летних сценах видны струи воды. Работа фонтанов показана условно.'},
  {name:'Дом правительства края',id:'government',width:75,model:government,x:208,y:90,z:53.9,yaw:-136.17,w:29.8,d:6.1,lift:17,
    note:'Длинный фасад обращён к площади Ленина. Сравните ряды окон высотного корпуса с невысокими крыльями по сторонам.'},
  {name:'Платинум Арена',id:'platinum',width:209,model:platinum,x:1229.3,y:84,z:-486.2,yaw:-48.5,w:48,d:86.5,lift:12,
    note:'Главный вход обращён к городским прудам. За высоким сводом ледовой арены видна более низкая крыша тренировочного катка.'},
  {name:'Терминал аэропорта Хабаровск',id:'terminal',width:300,model:terminal,x:7489.5,y:81,z:-5120.3,yaw:48.18,w:125,d:76,lift:10,
    note:'Со стороны города видны стеклянный фасад и наклонные опоры навеса. Поверните камеру, чтобы увидеть телетрапы со стороны перрона.'},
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
  const near=sites.filter(a=>!a.overlay&&Math.abs(tile.cx-a.x)<reach&&Math.abs(tile.cz-a.z)<reach);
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

export function landmarks(en,river){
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
    return mesh;
  }
  // Start with silhouettes. Build each detailed mesh once, only when in view.
  const tiers=sites.filter(a=>a.id).map(a=>({a,low:put(a.model(true),a,[a])}));
  for(const a of sites)if(!a.id)put(a.model(),a,[a]);
  en.onFrame.push(()=>{
    const eye=en.rig.cam.position;
    for(const entry of tiers){
      const {a,low}=entry;
      const limit=Math.max(850,a.width*10);
      const near=(eye.x-a.x)**2+(eye.y-a.y)**2+(eye.z-a.z)**2<limit*limit;
      const detail=near&&en.frustum.intersectsSphere(low.boundingSphere);
      if(detail&&!entry.high){
        entry.high=put(a.model(),a,[a]);
        if(a.model===square)entry.water=put(jets(),a,[a]);
      }
      low.visible=!detail;
      if(entry.high)entry.high.visible=detail;
      if(entry.water)entry.water.visible=detail&&river.ice===0;
    }
  });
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
    let nearest,dist=Infinity;
    for(const a of sites){
      const d=Math.hypot(p.x-a.x,p.z-a.z);
      if(d<dist){nearest=a;dist=d;}
    }
    const r=Math.max(nearest.w,44);
    if(dist<1.6*r)return blend(dist,r,nearest.y+nearest.lift);
  };
  const raycaster=new Raycaster();
  return ray=>{
    raycaster.ray.copy(ray);
    const hit=raycaster.intersectObjects(objects.filter(o=>o.visible),false)[0];
    return hit&&{...hit.object.userData.site,distance:hit.distance};
  };
}
