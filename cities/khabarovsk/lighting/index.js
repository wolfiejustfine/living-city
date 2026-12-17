import {BufferGeometry,Color,DataTexture,Float32BufferAttribute,Group,LinearFilter,LinearMipmapLinearFilter,Matrix4,Points,RedFormat} from 'three';
import {inland} from '../../../web/src/engine/water.ts';
import {U} from '../../../web/src/engine/env.ts';
import {lampMaterial} from '../../../web/src/engine/trees.ts';
import {Batch,B} from '../../../web/src/live/models.ts';
import {palette} from './palette.js';
import {bridgeLights,lightField,promenade} from './promenade.js';
import {buildings,ground,water} from './shaders.js';

export function tuneSky(s,cloud){
  const tone=palette(s.alt,cloud);
  for(const [key,factors] of [['uSunCol',tone.sun],['uSkyCol',tone.sky],['uGndCol',tone.ground],['uFogCol',tone.fog]]){
    const c=U[key].value;
    c.set(c.x*factors[0],c.y*factors[1],c.z*factors[2]);
  }
  U.uFogDen.value*=tone.haze;
  U.uLamps.value=Math.max(U.uLamps.value,tone.lamps);
}
export function illuminate(en){
  const row=promenade();
  const field=lightField([...row,[-1505,816,35,.29],[-1421,735,32,.22]],1024);
  const texture=new DataTexture(field,1024,1024,RedFormat);
  texture.generateMipmaps=true;
  texture.magFilter=LinearFilter;
  texture.minFilter=LinearMipmapLinearFilter;
  texture.needsUpdate=true;
  const {mats}=en.city;
  function style(keys,flag,source){
    for(const key of keys){
      const mat=mats[key];
      mat.defines[flag]=1;
      mat.defines.TIGHT_SHADOW=1;
      mat.uniforms.uPools={value:texture};
      mat.fragmentShader+=source;
    }
  }
  style(['base','overlay','structure','far','farov'],'CITY_PAVING',ground);
  style(['bld','bldFar'],'CITY_FACADE',buildings);
  style(['water','waterFar'],'RIVER_SURFACE',water);
  // Keep the near riverbank's trees and lights in the opening view on small devices.
  en.city.detailRange=4300;
  en.city.reflectInland=true;
  const pole=new B();
  pole.box(0,0,0,.39,.78,.39,'#43444b')
    .box(0,.64,0,.14,4.85,.14,'#424554')
    .box(0,5.4,0,.58,.72,.58,'#ffeaca',{glow:7})
    .box(0,6.12,0,.81,.21,.81,'#354152',{tx:.15,tz:.15});
  const group=new Group(),spots=bridgeLights(),white=new Color('#ffffff'),matrix=new Matrix4();
  en.scene.add(group);
  const poles=new Batch(pole.build(),false,group,m=>en.casters.push(m),row.length);
  for(const [x,z] of row){
    const y=en.city.height(x,z);
    poles.add(matrix.makeTranslation(x,y-.22,z),white,.5,0);
    spots.push([x,y+5.55,z]);
  }
  poles.flush();
  poles.mesh.frustumCulled=true;
  poles.mesh.computeBoundingSphere();
  // Reuse the renderer's small additive halos. Its vertex shader lifts road lights 7.5 m.
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(spots.flatMap(([x,y,z])=>[x,y-7.5,z]),3));
  const halos=new Points(geometry,lampMaterial);
  halos.renderOrder=30;
  group.add(halos);
  en.onFrame.push(()=>{
    // Local datum of the baked river, interpolated from the bridge to the central bank.
    if(inland.uIce.value>=1)en.city.waterInView=false;
    const z=en.rig.focus.z;
    U.uTide.value=27+5.5*Math.min(1,Math.max(0,(z+6300)/7000));
    halos.visible=U.uLamps.value>.015&&en.rig.pose.dist<13500;
    poles.mesh.visible=en.rig.pose.dist<6000;
  });
}
