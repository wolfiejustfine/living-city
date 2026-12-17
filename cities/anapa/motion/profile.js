import {measure,sample} from './paths.js';
import track from './rails.json' with {type:'json'};
export const rails=measure(track);
export const railEnd=rails.at(-1)[3]-13;
const run=railEnd-152, vmax=13, ramp=15, travel=run/vmax+ramp;
export const period=2*(travel+12);
// A push-pull train. Both cabs stay on their rails even during reversal.
export function train(t){
 const phase=((t+travel-22)%period+period)%period;
 const reverse=phase>=period/2,u=Math.min(phase%(period/2),travel);
 const dist=u<ramp?vmax*u*u/(2*ramp):u>travel-ramp?run-vmax*(travel-u)**2/(2*ramp):vmax*(u-ramp/2);
 return reverse?railEnd-dist:152+dist;
}
export function pose(path,s,side=0,radius=2){
 const end=path.at(-1)[3],p=sample(path,s);
 const a=sample(path,Math.max(0,s-radius)),b=sample(path,Math.min(end,s+radius));
 const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz);
 return {x:p[0]-dz/len*side,y:p[1],z:p[2]+dx/len*side,dx,dy:b[1]-a[1],dz};
}
export function season(date){
 const month=date.getUTCMonth();
 return {day:date.getUTCDay(),winter:month===11||month<=1};
}

import drive from './avenue.json' with {type:'json'};
export const avenue=measure(drive);
export const motor=t=>pose(avenue,Math.min(avenue.at(-1)[3]-4,1920+8*t),1.43);
export function sailing(hour,winter){
 return hour<7||hour>21.5?1:winter?2:5;
}
