import {BufferGeometry,Float32BufferAttribute,Points,Vector3,ShaderMaterial,AdditiveBlending} from 'three';
import {U} from '../../../web/src/engine/env.ts';
import {sunMoon} from '../../../web/src/engine/sky.ts';

import cranes from '../cranes.json' with {type:'json'};
import {walks,spans,docks} from './waterfront.js';
function installLamps(engine){
 const coords=[],kind=[];
 function lamp(x,z,height,k){
   coords.push(x,engine.city.height(x,z)+height,z);kind.push(k);
 }
 for(const [k,lines] of [walks,docks].entries())for(const path of lines){
   for(let i=1;i<path.length;i++){
     const [a,b]=path[i-1],[x,z]=path[i],n=Math.max(1,Math.round(Math.hypot(x-a,z-b)/(k?37:23)));
     for(let j=0;j<n;j++)lamp(a+(x-a)*j/n,b+(z-b)*j/n,k?8:3.7,k);
   }
 }
 // Match the eight physical lanterns on Honey Bridge and the two lift towers.
 for(const side of [-1,1]){
   for(const i of [0,1,4,5]){
     const x=-18.46+i*7.384,z=side*3.76;
     coords.push(1017.27+x*Math.cos(.106)-z*Math.sin(.106),[1.6875,3.1875,0,0,3.1875,1.6875][i]+3.59,24.72+x*Math.sin(.106)+z*Math.cos(.106));kind.push(2);
   }
   coords.push(-547.25+side*31*Math.cos(1.239),46.12,32+side*31*Math.sin(1.239));kind.push(3);
 }
 for(const [[a,b],[x,z],w,h] of spans.slice(1)){
   const len=Math.hypot(x-a,z-b),n=Math.ceil(len/(len>100?27:13));
   for(const side of [-1,1])for(let i=0;i<=n;i++){
     const t=i/n;
     lamp(a+(x-a)*t-side*w*(z-b)/len,b+(z-b)*t+side*w*(x-a)/len,
          2.75+Math.max(.6,h*Math.sin(t*Math.PI)),2);
   }
 }
 for(const [x,z,r] of cranes)lamp(x+22*Math.cos(r),z-22*Math.sin(r),34.45,3);
 const g=new BufferGeometry();
 g.setAttribute('position',new Float32BufferAttribute(coords,3));
 g.setAttribute('kind',new Float32BufferAttribute(kind,1));
 const mat=new ShaderMaterial({uniforms:{...U},transparent:true,depthWrite:false,blending:AdditiveBlending,
 vertexShader:`attribute float kind;uniform float uPx;varying float cat,amount;
 void main(){

 vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
 cat=kind;float d=max(1.,-mv.z);
 float s=mix(6.7,8.,step(2.5,kind))/(uPx*d);
 gl_PointSize=clamp(s,3.,34.);amount=clamp(s*.22,.08,1.);}`,
 fragmentShader:`uniform float uLamps;varying float cat,amount;
 void main(){vec2 v=gl_PointCoord*2.-1.;float d=dot(v,v);if(d>1.) discard;
 vec3 tint=cat<.5?vec3(1.,.51,.19):cat<1.5?vec3(.62,.85,1.):cat<2.5?vec3(1.,.71,.32):vec3(1.,.15,.04);
 float ring=exp(-d*5.)*.46+exp(-d*33.)*3.1;
 gl_FragColor=vec4(tint*ring*amount*uLamps,1.);}`});
 const points=new Points(g,mat);points.renderOrder=30;engine.scene.add(points);
 engine.onFrame.push(()=>{
   points.visible=U.uLamps.value>.015&&engine.rig.pose.dist<14000;
   if(points.visible)engine.city.lights.push(points);
 });
}
// Analytic highlights stay inexpensive on devices without the planar reflection pass.
const glints=`
float quay(vec2 p,vec2 a,vec2 b,float w,float rough){
 vec2 v=b-a;float k=clamp(dot(p-a,v)/dot(v,v),0.,1.);
 vec2 r=p-(a+v*k);
 float pattern=.22+.78*pow(.5+.5*cos(k*length(v)*.273+rough),4.);
 return exp(-dot(r,r)/(w*w))*pattern;
}
vec3 riverGlints(vec3 wp,vec3 V,vec2 sl,float px){
 vec2 p=wp.xz;
 if(p.x< -2180.||p.x>1360.||p.y< -510.||p.y>920.||V.y<.03)return vec3(0.);
 float grit=noise(p*.165+uWind*uTime*.05)-.5;
 vec2 r=p-V.xz/max(.09,V.y)*7.+sl*109.+grit*3.;
 float t=grit*4.+sl.x*21.;
 float w=clamp(3.+3./V.y+px,6.,36.);
 vec3 col=vec3(0.);
 if(p.x>370.){
   float shore=quay(r,vec2(592.,24.),vec2(1004.,73.),w,t)
     +quay(r,vec2(1004.,73.),vec2(994.,-95.),w,t)
     +quay(r,vec2(994.,-95.),vec2(871.,-131.),w,t)
     +quay(r,vec2(871.,-131.),vec2(726.,-227.),w,t)
     +quay(r,vec2(726.,-227.),vec2(615.,-255.),w,t)
     +quay(r,vec2(1039.,20.),vec2(1115.,395.),w,t);
   float bridge=quay(r,vec2(998.,22.),vec2(1035.,26.),w,t)
     +quay(r,vec2(1032.,401.),vec2(1108.,394.),w,t)
     +quay(r,vec2(1065.,-101.),vec2(1074.,-174.),w,t)
     +quay(r,vec2(505.,182.),vec2(671.,-399.),w,t);
   col=vec3(1.,.42,.12)*shore+vec3(1.,.63,.19)*bridge;
 }else if(p.x< -790.){
   float dock=quay(r,vec2(-1470.,235.),vec2(-989.,271.),w*1.6,t)
    +quay(r,vec2(-1758.,218.),vec2(-1451.,685.),w*1.6,t)
    +quay(r,vec2(-1445.,406.),vec2(-1403.,474.),w*1.6,t);
   col=vec3(.54,.79,1.)*dock;
 }else col=vec3(1.,.52,.17)*(quay(r,vec2(72.,-52.),vec2(385.,-41.),w,t)+quay(r,vec2(-564.,-17.),vec2(-531.,82.),w,t));
 return col*(.27+.38*grit)*(1.-.58*uReflOn);
}
`;
export function harbour(engine){
 const mats=engine.city.mats;
 for(const key of ['base','overlay','structure','far','farov']){
   const mat=mats[key];mat.defines.CITY_PAVING=1;
   mat.fragmentShader+=`
   vec3 paving(vec3 c,vec3 p,int m,float px,float road,float along,float across){
     if(m==0||m==10||m==11||m==13)c*=mix(vec3(.82,.89,.92),vec3(1.),uSnow);
     if((m>=1&&m<=6)||m==24)c*=mix(vec3(.48,.78,.72),vec3(1.),uSnow);
     if(road>.5&&m>=30&&m<=32)c+=uLamps*vec3(.122,.064,.023)*(.62+.38*cos(along*.173));
     if(m==20||m==21)c+=vec3(.075,.055,.031)*uLamps;
     return c;
   }`;
 }
 for(const key of ['bld','bldFar']){
   const mat=mats[key];mat.defines.CITY_FACADE=1;
   mat.fragmentShader+=`
   vec3 facade(vec3 c,vec3 p,float h,float H,vec3 N,float r,float px,float glazing){
     if(N.y>.32){
       float id=fract(r*19.31);
       vec3 metal=id<.26?vec3(.91,.42,.29):id<.49?vec3(.48,.67,.78):vec3(.88,.9,.91);
       return c*mix(metal,vec3(1.),uSnow);
     }
     c=mix(c,c*vec3(.48,.75,.98)+uSkyCol*.035,clamp(glazing*1.6,0.,.9));
     c+=vec3(.096,.045,.013)*uLamps*(1.-smoothstep(1.,6.,h))*(.5+.5*r);
     return c;
   }`;
 }
 const sea=mats.sea,bg=engine.scene.children.find(m=>m.renderOrder===-100)?.material;
 if(!bg||!sea.fragmentShader.includes('if(uInland<.5){'))throw Error('Check sky and water shader');
 installLamps(engine);
 const disc={value:new Vector3()};
 bg.uniforms.uDisc=disc;
 // Keep the sun at its astronomical altitude, even when shadow bias raises the lighting vector.
 bg.fragmentShader=bg.fragmentShader.replace('void main(){','uniform vec3 uDisc;void main(){')
 .replace('dot(d,uSunDir)','dot(d,uDisc)')
 .replace('pow(s,1800.)*8.+pow(s,24.)*.12','(smoothstep(.999976,.999991,s)*6.+pow(s,460.)*.43+pow(s,24.)*.12)*smoothstep(-.008,.005,d.y)')
 .replace('1.-exp(-max(d.y,0.)*4.)','1.-exp(-max(d.y,0.)*8.)');
 for(const water of [sea,mats.water,mats.waterFar]){
 water.uniforms.uDisc=disc;
 water.fragmentShader=water.fragmentShader.replace('void main(){','uniform vec3 uDisc;\n'+glints+'\nvoid main(){')
 .replace('if(uInland<.5){','if(uLamps>.02&&px<12.)c+=uLamps*riverGlints(vW,V,sl,px);if(uInland<.5){if(uWakeCount>0)c=mix(c,(uSunCol*.26+uSkyCol*.86)*vec3(.8,.94,.98),wakeFoam(vW.xz,px));')
 // Additive harbour lights can overlap in the HDR reflection buffer.
 // Their accumulated alpha is not a valid weight for interpolating colours.
 .replace('float w=acc.a*rk;', 'float w=clamp(acc.a,0.,1.)*rk;')
 .replace('s.a*wt;', 'clamp(s.a,0.,1.)*wt;')
 .replace('normalize(V+uSunDir)','normalize(V+uDisc)')
 .replace('smoothstep(-.02,.1,uSunDir.y)','smoothstep(-.03,.025,uDisc.y)');
 }
 return (ms,alt)=>{
   const a=sunMoon(ms).sun.az*Math.PI/180,t=alt*Math.PI/180;
   disc.value.set(Math.sin(a)*Math.cos(t),Math.sin(t),-Math.cos(a)*Math.cos(t));
 };
}
