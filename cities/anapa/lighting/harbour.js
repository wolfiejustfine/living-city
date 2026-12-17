import {BufferGeometry,Float32BufferAttribute,Points,Vector3,ShaderMaterial,AdditiveBlending} from 'three';
import {U} from '../../../web/src/engine/env.ts';
import {sunMoon} from '../../../web/src/engine/sky.ts';

// Simplified local OSM path centrelines (x east, z south). Lamp positions are illustrative.
export const promenade=[
 [[-1549,4936],[-1692,4748],[-1709,4685],[-1703,4618],[-1730,4516],[-1765,4437],[-1737,4408],[-1617,4369],[-1571,4301],[-1552,4232],[-1541,4141],[-1584,3969],[-1577,3951],[-1438,3928],[-1264,3887],[-1216,3865],[-1103,3845]],
 [[-1052,3838],[-1059,3812],[-1014,3693],[-1006,3510]],
 [[-990,3891],[-803,3937],[-619,3939],[-554,3904],[-539,3894],[-395,3786],[-323,3702],[-242,3576],[-194,3587],[-146,3549]],
 [[-177,3501],[4,3133],[27,2988]]
];
function installLamps(engine,reduced){
 const coords=[],kind=[];
 for(const [j,path] of promenade.entries()){
   for(let i=1;i<path.length;i++){
     const [a,b]=path[i-1],[x,z]=path[i],n=Math.max(1,Math.round(Math.hypot(x-a,z-b)/23));
     for(let k=0;k<n;k++){
       const px=a+(x-a)*k/n,pz=b+(z-b)*k/n;
       coords.push(px,Math.max(1.5,engine.city.height(px,pz))+5.1,pz);
       kind.push(j===1?1:0);
     }
   }
 }
 coords.push(-1567.3,engine.city.height(-1567.3,4890.3)+21.07,4890.3);kind.push(2);
 const g=new BufferGeometry();
 g.setAttribute('position',new Float32BufferAttribute(coords,3));
 g.setAttribute('kind',new Float32BufferAttribute(kind,1));
 const mat=new ShaderMaterial({uniforms:{...U,steady:{value:+reduced.matches}},transparent:true,depthWrite:false,blending:AdditiveBlending,
 vertexShader:`attribute float kind;uniform float uPx;varying float cat,amount;
 void main(){
 // The beacon sprite sits on the near face of the solid lantern, behind any intervening buildings.
 vec3 p=position;
 if(kind>1.5)p.xz+=normalize(cameraPosition.xz-position.xz+vec2(.0001))*1.89;
 vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 cat=kind;float beacon=step(1.5,kind);float d=max(1.,-mv.z);
 float s=mix(6.6,11.,beacon)/(uPx*d);
 gl_PointSize=clamp(s,mix(3.,7.,beacon),mix(36.,96.,beacon));amount=clamp(s*.28,.14,1.);}`,
 fragmentShader:`uniform float uLamps,uTime,steady;varying float cat,amount;
 void main(){vec2 v=gl_PointCoord*2.-1.;float d=dot(v,v);if(d>1.) discard;
 vec3 tint=cat<.5?vec3(1.,.51,.19):vec3(.69,.90,1.);
 float ring=exp(-d*5.)*.46+exp(-d*33.)*3.1;
 if(cat>1.5){float t=mod(uTime,13.);float wave=smoothstep(.0,.32,t)*(1.-smoothstep(2.7,3.,t))+smoothstep(5.,5.3,t)*(1.-smoothstep(7.7,8.,t));
 tint=vec3(1.,.055,.009);ring=(.64*exp(-d*6.)+5.*exp(-d*38.))*mix(.09+.91*wave,1.,steady);}
 gl_FragColor=vec4(tint*ring*amount*uLamps,1.);}`});
 const points=new Points(g,mat);points.renderOrder=30;engine.scene.add(points);
 engine.onFrame.push(()=>{
   points.visible=U.uLamps.value>.015&&engine.rig.pose.dist<14000;
   mat.uniforms.steady.value=+reduced.matches;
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
vec3 bayLights(vec3 wp,vec3 V,vec2 sl,float px){
 vec2 p=wp.xz;
 if(p.x< -2300.||p.x>350.||p.y<2500.||p.y>5350.||V.y<.03)return vec3(0.);
 float grit=noise(p*.074+uWind*uTime*.02)-.5;
 vec2 r=p-V.xz/max(.08,V.y)*12.+sl*204.+grit*6.;
 float t=grit*5.+sl.x*28.;
 float w=clamp(7.+5./V.y+px,8.,60.);
 float pier=quay(r,vec2(-1004.,3505.),vec2(-1004.,3728.),w,t);
 float shore=quay(r,vec2(-1480.,3830.),vec2(-1070.,3730.),w,t)
  +quay(r,vec2(-981.,3760.),vec2(-680.,3900.),w,t)
  +quay(r,vec2(-676.,3900.),vec2(-414.,3747.),w,t)
  +quay(r,vec2(-414.,3747.),vec2(-192.,3400.),w,t);
 return (vec3(1.,.42,.12)*shore+vec3(.67,.87,1.)*pier)*(.32+.45*grit)*(1.-.55*uReflOn);
}
`;
export function harbour(engine,reduced){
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
 installLamps(engine,reduced);
 const disc={value:new Vector3()};
 bg.uniforms.uDisc=disc;sea.uniforms.uDisc=disc;
 // Keep the sun at its astronomical altitude, even when shadow bias raises the lighting vector.
 bg.fragmentShader=bg.fragmentShader.replace('void main(){','uniform vec3 uDisc;void main(){')
 .replace('dot(d,uSunDir)','dot(d,uDisc)')
 .replace('pow(s,1800.)*8.+pow(s,24.)*.12','(smoothstep(.999976,.999991,s)*6.+pow(s,460.)*.43+pow(s,24.)*.12)*smoothstep(-.008,.005,d.y)')
 .replace('1.-exp(-max(d.y,0.)*4.)','1.-exp(-max(d.y,0.)*8.)');
 sea.fragmentShader=sea.fragmentShader.replace('void main(){','uniform vec3 uDisc;\n'+glints+'\nvoid main(){')
 .replace('if(uInland<.5){','if(uInland<.5){if(uWakeCount>0&&px<5.)c=mix(c,(uSunCol*.33+uSkyCol*.86+vec3(.11))*vec3(.8,.94,.98),wakeFoam(vW.xz,px));if(uLamps>.02&&px<20.)c+=uLamps*bayLights(vW,V,sl,px);')
 // Additive harbour lights can overlap in the HDR reflection buffer.
 // Their accumulated alpha is not a valid weight for interpolating colours.
 .replace('float w=acc.a*rk;', 'float w=clamp(acc.a,0.,1.)*rk;')
 .replace('s.a*wt;', 'clamp(s.a,0.,1.)*wt;')
 .replace('normalize(V+uSunDir)','normalize(V+uDisc)')
 .replace('smoothstep(-.02,.1,uSunDir.y)','smoothstep(-.03,.025,uDisc.y)');
 return (ms,alt)=>{
   const a=sunMoon(ms).sun.az*Math.PI/180,t=alt*Math.PI/180;
   disc.value.set(Math.sin(a)*Math.cos(t),Math.sin(t),-Math.cos(a)*Math.cos(t));
 };
}
