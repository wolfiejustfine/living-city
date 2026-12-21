export const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
export function mix(a,b,u){
 return a.map((v,i)=>i===2?Math.exp(Math.log(v)+(Math.log(b[i])-Math.log(v))*u):i===3?v+((b[i]-v+540)%360-180)*u:v+(b[i]-v)*u)
}
export function camera(profile,lens,w,h,reduced){
 const portrait=w<h, base=profile.photos[0], asp=w/h;
 // Fit a constant angular tower span. Crop the photograph around its lantern, never stretch it.
 function pair(photo){
  const [x,z,d,az,tilt,y]=photo.pose;
  if(photo.paired)return {pose:[x,z,Math.max(d,47/Math.min(1,asp)),az,tilt,y,.5,.47]};
  const height=Math.max(w/photo.ratio,h)*1.025,width=height*photo.ratio;
  const u=portrait?.575:Math.max(.66,Math.min(.806,1-(1-photo.landmark[0])*width/w-.002));
  const v=portrait?.32:.315;
  const left=Math.max(w-width,Math.min(0,u*w-photo.landmark[0]*width));
  const top=Math.max(h-height,Math.min(0,v*h-photo.landmark[1]*height));
  const ax=(left+photo.landmark[0]*width)/w,ay=(top+photo.landmark[1]*height)/h;
  const fov=2*Math.atan(Math.tan(Math.PI/18)*h/height)*180/Math.PI;
  return {pose:[x,z,d,az,tilt,y,ax,ay,fov],left,top,width,height};
 }
 function adapt(arr,key){
  const a=arr.slice();if(portrait){a[6]=.51;a[7]=Math.min(a[7],.495);a[2]*=Math.min(1.95,Math.max(1,.79/asp))}
  return [...a,20]
 }
 function pose(k,u,t){
  const s=profile.shots[k];
  if(s.photo!=null)return pair(profile.photos[s.photo]).pose;
  if(k==='end')return adapt(profile.shots.return.b,k);
  if(!s.a)return;
  const a=adapt(s.a,k),b=s.match?pair(base).pose:adapt(s.b,k);
  let p=mix(a,b,reduced?1:ease(u));
  if(s.ship){
   lens.sim.clock.sail=reduced?10:t;
   const boat=lens.sim.ship(1);p[0]=boat.x;p[1]=boat.z;
  }
  return p
 }
 return {pair,pose}
}
export function install(lens){
 const {engine,rig,sim}=lens;
 const old=rig.focusHeight;
 lens.h=old;
 rig.focusHeight=p=>lens.controlled?lens.focus:old?.(p);
 // The native renderer still owns frame timing, quality adaptation and tile streaming.
 lens.set=(pose)=>{
  if(!pose)return;
  let [x,z,dist,az,tilt,y,u=.5,v=.5,fov=20]=pose;
  lens.controlled=true;lens.focus=rig.focusY=y;rig.snap({x,z,dist,az,tilt});
  const w=engine.canvas.clientWidth,h=engine.canvas.clientHeight;
  rig.cam.fov=fov;rig.cam.setViewOffset(w,h,(.5-u)*w,(.5-v)*h,w,h);rig.update(0);
  lens.pose=pose;
 };
 lens.read=()=>{let p=rig.pose;return [p.x,p.z,p.dist,p.az,p.tilt,rig.focus.y,...(lens.pose?.slice(6,8)||[.5,.5]),rig.cam.fov]};
 lens.project=(x,z,y)=>{const a=rig.focus.clone().set(x,y,z).project(rig.cam);return [(a.x+1)*innerWidth/2,(1-a.y)*innerHeight/2,a.z]};
 lens.daylight=(t,win)=>{
  const m=Math.round(810+200*ease((t-21)/12)+18*ease((t-32)/6));
  if(m===lens.minute)return;
  lens.minute=m;win.filmTime=Date.UTC(2026,6,12,0,m);lens.lights.refresh();
 };
}
