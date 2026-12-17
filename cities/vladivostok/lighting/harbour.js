import {BufferGeometry,Float32BufferAttribute,Points} from 'three';
import {lampMaterial} from '../../../web/src/engine/trees.ts';
import {U} from '../../../web/src/engine/env.ts';
import {crossings} from '../bridges.js';

// Draw the virtual deck and pylon light paths below the surface. The reflected
// position is view-dependent, even when the low tier omits the mirror pass.
const reflection=`
vec3 crossingLight(vec3 W,vec3 V,vec2 sl,vec2 centre,vec2 axis,float span,float deck,float top,vec3 tint){
 vec2 p=W.xz-centre;
 if(dot(p,p)>5200000.||V.y<.03)return vec3(0.);
 vec2 side=vec2(-axis.y,axis.x);
 vec2 slope=-V.xz/V.y;
 vec2 r=p+slope*deck;
 float jag=noise(W.xz*.137+uTime*.06)-.5;
 float crossDist=abs(dot(r,side)+sl.x*185.+jag*6.);
 float along=dot(r,axis);
 float bulbs=.22+.78*pow(.5+.5*cos(along*.176+sl.y*32.),3.);
 float row=(1.-smoothstep(span*.49,span*.59,abs(along)))*exp(-crossDist*.067)*bulbs;
 vec3 lights=vec3(1.,.51,.19)*row*.62;
 for(int i=0;i<2;i++){
   vec2 base=p-axis*(i==0?-.5:.5)*span;
   float h=clamp(-dot(base,slope)/max(.001,dot(slope,slope)),0.,top);
   vec2 tower=base+slope*h+sl*225.;
   float streak=exp(-length(tower)*.044)*(.54+.46*jag);
   lights+=tint*streak*.65;
 }
 return lights*(.62+.38*noise(W.xz*.072+uTime*.1))*(1.-.56*uReflOn);
}
`;
const shine=crossings.map(m=>'c+=uLamps*crossingLight(vW,V,sl,vec2('+m.x+'.,'+m.z+'.),vec2('+m.ux+','+m.uz+'),'+m.span+'.,'+m.deck+'.,'+m.top+'.,'+(m.id==='golden'?'vec3(1.,.57,.22)':'vec3(.31,.6,1.)')+');').join('\n');
export function harbour(engine){
 const mats=engine.city.mats;
 for(const key of ['base','overlay','structure','far','farov']){
   const mat=mats[key];mat.defines.CITY_PAVING=1;
   mat.fragmentShader+=`
   vec3 paving(vec3 c,vec3 p,int m,float px,float road,float along,float across){
     if(m==0||m==10||m==11||m==13)c*=mix(vec3(.78,.84,.89),vec3(1.),uSnow);
     if((m>=1&&m<=6)||m==24)c*=mix(vec3(.49,.74,.72),vec3(1.),uSnow);
     if(road>.5&&m>=30&&m<=32)c+=uLamps*vec3(.115,.058,.024)*(.65+.35*cos(along*.173));
     if(m==20||m==21)c+=vec3(.092,.06,.035)*uLamps;
     return c;
   }`;
 }
 for(const key of ['bld','bldFar']){
   const mat=mats[key];mat.defines.CITY_FACADE=1;
   mat.fragmentShader+=`
   vec3 facade(vec3 c,vec3 p,float h,float H,vec3 N,float r,float px,float glazing){
     if(N.y>.32){
       float id=fract(r*19.31);
       vec3 metal=id<.18?vec3(.95,.43,.31):id<.49?vec3(.41,.64,.76):vec3(.72,.79,.86);
       return c*mix(metal,vec3(1.),uSnow);
     }
     c=mix(c,c*vec3(.48,.75,.98)+uSkyCol*.035,clamp(glazing*1.6,0.,.9));
     c+=vec3(.075,.035,.012)*uLamps*(1.-smoothstep(1.,6.,h))*(.5+.5*r);
     return c;
   }`;
 }
 const mat=mats.sea,marker='if(uInland<.5){';
 if(!mat.fragmentShader.includes(marker))throw Error('Sea shader changed');
 mat.fragmentShader=mat.fragmentShader.replace('void main(){',reflection+'\nvoid main(){')
   .replace(marker,marker+'\nif(uWakeCount>0&&px<5.)c=mix(c,(uSunCol*.33+uSkyCol*.86+vec3(.11))*vec3(.8,.94,.98),wakeFoam(vW.xz,px));\nif(uLamps>.01&&px<22.){'+shine+'}\n');
 const lights=[];
 for(const m of crossings){
   for(let j=-Math.floor(m.span/72);j<=Math.floor(m.span/72);j++){
     for(const r of [-1,1]){
       const d=r*(m.width*.5-1);
       lights.push(m.x+m.ux*j*36-m.uz*d,m.deck-2,m.z+m.uz*j*36+m.ux*d)
     }
   }
 }
 const geo=new BufferGeometry();
 geo.setAttribute('position',new Float32BufferAttribute(lights,3));
 const points=new Points(geo,lampMaterial);points.renderOrder=30;engine.scene.add(points);
 engine.onFrame.push(()=>{points.visible=U.uLamps.value>.015&&engine.rig.pose.dist<12500});
}
