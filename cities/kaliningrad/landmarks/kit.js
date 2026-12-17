import {Color} from 'three';
import {B} from '../../../web/src/live/models.ts';

export const ivory='#f9f4e3',glass='#355168',gold='#e7ae37',stone='#ada698';
const palette=new Map();
export function rgb(hex){
  if(!palette.has(hex))palette.set(hex,new Color(hex).toArray());
  return palette.get(hex);
}
export const rad=d=>d*Math.PI/180;

// Mesh components in metres. Front faces look toward +Z.
export class Kit extends B {
  turn(angle,draw){
    const from=this.p.length,c=Math.cos(angle),s=Math.sin(angle);
    draw();
    for(const a of [this.p,this.n])for(let i=from;i<a.length;i+=3){
      const x=a[i],z=a[i+2];a[i]=c*x+s*z;a[i+2]=c*z-s*x;
    }
  }
  beam(x,y,X,Y,z,w,d,color,glow=0){
    const from=this.p.length,len=Math.hypot(X-x,Y-y),c=(X-x)/len,s=(Y-y)/len;
    this.box(0,-w/2,z,len,w,d,color,{glow});
    for(const a of [this.p,this.n])for(let i=from;i<a.length;i+=3){
      const u=a[i],v=a[i+1];
      a[i]=c*u-s*v+(a===this.p?(x+X)/2:0);
      a[i+1]=s*u+c*v+(a===this.p?(y+Y)/2:0);
    }
  }
  lathe(x,z,profile,color,n=24){
    const pt=(i,[y,r])=>[x+Math.sin(2*Math.PI*i/n)*r,y,z+Math.cos(2*Math.PI*i/n)*r];
    for(let i=0;i<n;i++)for(let j=1;j<profile.length;j++){
      const lo=profile[j-1],hi=profile[j];
      this.quad(pt(i,lo),pt(i+1,lo),pt(i+1,hi),pt(i,hi),rgb(color));
    }
  }
}
