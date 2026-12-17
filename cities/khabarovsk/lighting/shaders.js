import {axis,west,east,spans,slope} from '../landmarks/bridge.js';
import {extent} from './promenade.js';

const pools=`
uniform sampler2D uPools;
float pool(vec2 p){
  return texture(uPools,(p-vec2(${extent[0]}.,${extent[1]}.))/${extent[2]}.).r;
}`;

export const ground=pools+`
vec3 paving(vec3 c,vec3 p,int m,float px,float road,float along,float across){
  float fine=1.-smoothstep(.6,2.,px);
  float dry=1.-uSnow;
  if((m>=1&&m<=6)||m==24||m==25){
    float grass=noise(p.xz*.0025);
    c*=mix(vec3(1.),mix(vec3(.32,.54,.49),vec3(.69,.86,.75),grass),dry);
  }else if(m==0||m==10||m==11||m==13){
    c*=mix(vec3(1.),vec3(.73,.79,.81),dry);
  }
  if(m==17||m==27||m==28){
    // Wide paving slabs with a staggered joint and a little variation between stones.
    vec2 grid=mat2(.819,.574,-.574,.819)*p.xz/vec2(2.4,1.2);
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 edge=abs(fract(grid)-.5);
    float seam=smoothstep(.43,.5,max(edge.x,edge.y));
    c*=1.+dry*fine*(.09*(h21(floor(grid))-.5)-.14*seam);
    if(m==28)c+=vec3(.045,.026,.014)*uLamps;
  }else if(road>.5&&m>=30&&m<=32){
    float kerb=smoothstep(.84,.98,abs(across));
    c*=1.-dry*.17;
    c+=vec3(.17,.17,.16)*kerb*fine*(1.-uNight)*dry;
    float bulbs=.5+.5*cos(along*.17453);
    c+=uLamps*vec3(.115,.062,.025)*(.44+.56*bulbs)*(.4+.6*kerb);
  }
  if(uLamps>.01&&p.x<100.&&p.z> -450.)c+=pool(p.xz)*uLamps*vec3(.23,.115,.046);
  return c;
}`;

export const buildings=`
vec3 facade(vec3 c,vec3 p,float h,float H,vec3 N,float r,float px,float glazing){
  float closeUp=1.-smoothstep(.55,2.1,px);
  if(N.y>.32){
    // Quiet blue metal, red oxide and grey roofs. Keep snow white.
    float tint=fract(r*19.31);
    vec3 metal=tint<.18?vec3(.99,.48,.34):tint<.46?vec3(.46,.69,.79):vec3(.74,.80,.85);
    float seam=1.-smoothstep(.0,.11,abs(fract((p.x+p.z*.42)*.36)-.5));
    c*=mix(vec3(1.),metal*(1.-.19*seam*closeUp),1.-uSnow);
    return c;
  }
  float base=1.-smoothstep(.4,4.,h);
  float cornice=(1.-smoothstep(.2,.6,abs(H-h-.78)))*step(6.,H);
  float belt=1.-smoothstep(.07,.24,abs(h-3.68));
  c*=1.-base*.25+closeUp*(cornice*.21-belt*.2);
  // A cool sky tint in glazing and reflected warm street light at the plinth.
  c=mix(c,c*vec3(.46,.72,.95)+uSkyCol*.035,clamp(glazing*1.65,0.,.9));
  c+=vec3(.078,.039,.017)*uLamps*base*(.55+.45*r);
  return c;
}`;

export const water=pools+`
vec3 riverLight(vec3 c,vec3 p,vec3 V,vec2 sl,float px){
  // Wide ripples remain visible at map scale. Fine ripples fade at grazing angles.
  vec2 q=mat2(.79,.613,-.613,.79)*p.xz;
  float swell=noise(q*vec2(.00085,.006)+uWind*uTime*.002);
  float ripple=noise(q*vec2(.013,.035)+vec2(.001,.013)*uTime+vec2(.1,.24)*swell);
  float crest=smoothstep(.32,.79,ripple*.72+.28*noise(p.xz*.021-uWind*uTime*.012)+.23*(swell-.5)+sl.y);
  float glint=crest*crest*(1.-smoothstep(3.,16.,px));
  float skyMix=pow(1.-clamp(V.y,0.,1.),2.);
  c*=vec3(.76,.88,1.03)*(.84+.30*swell);
  c+=mix(uZenith,uHorizon,skyMix)*(.024+.14*skyMix+.056*glint);
  c+=uSunCol*vec3(.012,.009,.006)*glint*(1.-uCloud);
  if(uLamps<.01)return c;
  float scatter=.22+1.6*glint+.8*crest;
  vec2 ray=V.xz/max(length(V.xz),.1);
  vec2 across=vec2(-ray.y,ray.x);
  float wash=0.;
  // Sample the pools behind the fragment along the view ray. The ice pass
  // covers this together with wakes, so no light trails travel over solid ice.
  if(p.x> -2650.&&p.x<100.&&p.z> -650.&&p.z<2250.){
    vec2 dir=ray+across*(sl.x*.44+.058*(ripple-.5));
    float reach=1.-.72*V.y;
    for(int i=0;i<7;i++){
      float t=(float(i)+.5)/7.;
      wash+=pool(p.xz-dir*(7.+t*t*145.*reach))*(1.-t*.83);
    }
    wash*=.31;
  }
  // Light from the lamps on the bridge spans for devices without planar reflections.
  if(p.x>${west-180}.&&p.x<${east+180}.&&abs(p.z+6269.)<960.){
    vec2 n=normalize(vec2(${slope},1.));
    float dist=dot(p.xz-vec2(${west}.,${axis(west)+5.26}),n);
    float facing=dot(ray,n);
    float t=dist/((facing<0.?-1.:1.)*max(abs(facing),.15));
    float x=p.x-t*ray.x+sl.x*28.;
    float d=abs(fract((x-(${west}.0))/${(east-west)/(spans*4)}+.5)-.5);
    float span=step(${west}.,x)*step(x,${east}.)*smoothstep(.08,.38,abs(facing));
    float streak=(1.-smoothstep(.025,.25,d))*exp(-abs(t-36.)*.017);
    wash+=(.087*exp(-abs(dist)*.029)+.54*streak*smoothstep(-5.,9.,t))*span;
  }
  return c+vec3(.92,.47,.16)*wash*scatter*uLamps;
}`;
