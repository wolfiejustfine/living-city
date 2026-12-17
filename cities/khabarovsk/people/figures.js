import {Color,Group,Matrix4,CircleGeometry,InstancedMesh,MeshBasicMaterial} from 'three';
import {B,Batch} from '../../../web/src/live/models.ts';
import {Kit} from '../landmarks/kit.js';

const colours=hex=>hex.split(' ').map(c=>new Color('#'+c));
const coats=colours('e75932 198e96 e5ac25 b04564 347eb6 f8ecda 7e9e45 a26040 455a7a');
const trousers=colours('263148 394a5f 46403d 536582');
const skin=colours('eac19a c98760 d9a07b f3c99e');
const white=new Color('#ffffff'),shoe=new Color('#323239');
const tau=Math.PI*2;
function top(style){
  const b=new Kit(),hair=['#362920','#5b3826','#332c29','#99552b'][style];
  b.box(0,-.07,0,.33,.32,.256,'#fff',{tint:1,tx:.035})
    .box(0,.239,0,.34,.28,.223,'#fff',{tint:1,tx:-.06})
    .box(0,.508,-.012,.29,.068,.206,'#fff',{tint:.83,tx:.077})
    .box(0,.54,-.015,.113,.108,.107,'#db9577');
  b.lathe(0,-.035,[[.61,.064],[.68,.112],[.788,.116],[.84,.077]],['#eac19a','#c98760','#d9a07b','#f3c99e'][style],8);
  b.lathe(0,-.019,[[.75,.12],[.838,.119],[.868,.068],[.88,0]],hair,8);
  if(style===1)b.box(0,.59,.08,.19,.205,.08,hair);
  if(style===2)b.box(0,.815,-.05,.249,.075,.3,'#f9bf40',{tx:.048,tz:.088});
  if(style===0||style===2)b.box(0,.065,.167,.274,.36,.15,'#354554',{tx:.049})
    .box(0,.13,.245,.199,.085,.025,'#988058');
  return b.build();
}
function wheel(){
  const b=new Kit();
  // Kit.beam is in the XY plane. Rotate it around Y into the wheel's YZ plane.
  b.turn(90,()=>{
    for(let i=0;i<16;i++){
      const a=i*tau/16,t=(i+1)*tau/16;
      b.beam(.325*Math.cos(a),.325*Math.sin(a),.325*Math.cos(t),.325*Math.sin(t),0,.044,.042,'#202834');
      if(i%2===0)b.beam(0,0,.31*Math.cos(a),.31*Math.sin(a),0,.014,.017,'#abb8bf');
    }
    b.box(.28,-.022,0,.042,.044,.049,'#ffc251');
  });
  return b.build();
}
function bikeFrame(){
  const b=new Kit();
  b.turn(90,()=>{
    for(const [x,y,X,Y] of [[-.54,.345,-.15,.84],[-.54,.345,0,.35],[0,.35,-.15,.84],
      [-.15,.84,.38,.8],[0,.35,.38,.8],[.54,.345,.33,.95]]){
      b.beam(x,y,X,Y,0,.056,.055,'#cc5533');
    }
  });
  b.box(0,.84,.15,.154,.064,.26,'#262631')
   .box(0,.92,-.337,.58,.045,.045,'#263039')
   .box(0,.74,-.45,.07,.07,.09,'#f7f6ce',{glow:2})
   .box(0,.68,.39,.066,.059,.069,'#f63722',{glow:3});
  return b.build();
}

// Two-link inverse kinematics in the sagittal plane, knee forward, elbow back.
export function joint(y,z,Y,Z,length,side){
  const dy=Y-y,dz=Z-z,d=Math.max(.001,Math.hypot(dy,dz));
  const k=side*Math.sqrt(Math.max(0,length*length-d*d*.25))/d;
  return [(y+Y)*.5-dz*k,(z+Z)*.5+dy*k];
}

export function figures(en){
  const group=new Group(),batches=[];
  en.scene.add(group);
  const batch=(geometry,n)=>{
    const b=new Batch(geometry,false,group,()=>{},n);
    batches.push(b);return b;
  };
  const heads=[0,1,2,3].map(i=>batch(top(i),32));
  const frame=batch(bikeFrame(),24),tyre=batch(wheel(),48);
  const bone=batch(new B().box(0,-.5,0,1,1,1,'#fff',{tint:1}).build(),1024);
  const blob=new InstancedMesh(new CircleGeometry(1,10).rotateX(-Math.PI/2),
    new MeshBasicMaterial({color:'#101829',transparent:true,opacity:.47,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),180);
  blob.frustumCulled=false;blob.count=0;group.add(blob);
  let count=0;
  const root=new Matrix4(),m=new Matrix4(),world=new Matrix4(),incline=new Matrix4();
  function part(mesh,col,x,y,z,angle=0,w=1,h=1,d=1){
    const c=Math.cos(angle),s=Math.sin(angle);
    m.set(w,0,0,x,0,h*c,-d*s,y,0,h*s,d*c,z,0,0,0,1);
    mesh.add(world.multiplyMatrices(root,m),col,.5,0);
  }
  function link(x,y,z,Y,Z,w,col){
    part(bone,col,x,(y+Y)*.5,(z+Z)*.5,Math.atan2(Z-z,Y-y),w,Math.hypot(Y-y,Z-z)+.025,w);
  }
  function draw(p,y,slope,bike,distance,seed,phase){
    const style=Math.floor(seed*4),jacket=coats[Math.floor(seed*coats.length)];
    const pants=trousers[style],scale=bike?1:.92+.14*seed;
    root.makeRotationY(Math.atan2(-p.dx,-p.dz));
    if(bike)root.multiply(incline.makeRotationX(slope));
    root.scale({x:scale,y:scale,z:scale}).setPosition(p.x,y+.035,p.z);
    const cycle=distance*tau/(bike?4.7:1.42*scale)+phase;
    const hip=bike?.918:.889+.021*Math.cos(2*cycle),seat=bike?.124:0;
    part(heads[style],jacket,0,hip,seat,bike?-.52:-.055);
    if(bike){
      part(frame,white,0,0,0);
      for(const z of [-.54,.54])part(tyre,white,0,.347,z,-distance/.347);
    }
    for(const s of [-1,1]){
      const a=cycle+(s<0?Math.PI:0),swing=Math.sin(a),lift=Math.max(0,Math.cos(a));
      const ankle=bike?.383+.176*Math.cos(a):.096+.148*lift;
      const foot=bike?.035-.176*swing:-.336*swing+.07*lift;
      const [k,l]=joint(hip,seat,ankle,foot,.447,1);
      const x=s*(bike?.134:.093);
      link(x,hip,seat,k,l,.135,pants);
      link(x,k,l,ankle,foot,.105,pants);
      part(bone,shoe,x,ankle-.043,foot-.045,0,.123,.091,.235);
      const sy=hip+(bike?.395:.455),sz=bike?-.115:-.027;
      const hy=bike?.948:sy-.555+.07*swing*swing;
      const hz=bike?-.34:.225*swing-.086;
      const [u,v]=joint(sy,sz,hy,hz,.306,-1);
      link(.211*s,sy,sz,u,v,.111,jacket);
      link(.211*s,u,v,hy,hz,.09,jacket);
      part(bone,skin[style],.211*s,hy,hz,0,.086,.093,.092);
    }
    if(count<180){
      m.makeRotationX(bike?0:slope).scale({x:bike?.4:.36,y:1,z:bike?1:.48});
      blob.setMatrixAt(count++,world.multiplyMatrices(root,m));
    }
  }
  function flush(){
    for(const b of batches)b.flush();
    blob.count=count;
    blob.visible=count>0;
    if(blob.visible)blob.instanceMatrix.needsUpdate=true;
    count=0;
  }
  return {draw,flush};
}
