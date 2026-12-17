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
  arch(x,y,z,r,thick,c,fill=null,n=12){
    const pt=(i,R,d=0)=>[x+Math.cos(Math.PI*i/n)*R,y+Math.sin(Math.PI*i/n)*R,z+d];
    for(let i=0;i<n;i++){
      this.quad(pt(i,r),pt(i,r+thick),pt(i+1,r+thick),pt(i+1,r),rgb(c));
      if(fill)this.quad([x,y,z-.025],pt(i,r,-.025),pt(i+1,r,-.025),[x,y,z-.025],rgb(fill),0,1);
    }
  }
  window(x,y,z,w,h,trim=.19){
    const top=y+h-w*.5;
    this.box(x,y,z,w,top-y,.12,glass,{glow:1});
    for(const sign of [-1,1])this.box(x+sign*(w+trim)/2,y,z,trim,top-y,.3,ivory);
    this.box(x,y-.13,z,w+trim*3,.18,.42,ivory);
    this.arch(x,top,z+.11,w*.5,trim,ivory,glass,8);
    this.box(x,y,z+.12,.09,h-.03,.09,ivory);
    this.box(x,top-.12,z+.12,w,.09,.09,ivory);
  }
  clock(x,y,z,r){
    for(let i=0;i<32;i++){
      const p=a=>[x+Math.cos(a)*r,y+Math.sin(a)*r,z];
      this.quad([x,y,z],p(i*Math.PI/16),p((i+1)*Math.PI/16),[x,y,z],rgb(ivory),0,1);
    }
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,dx=Math.sin(a)*r,dy=Math.cos(a)*r;
      this.beam(x+.73*dx,y+.73*dy,x+dx,y+dy,z+.05,.09*r,.05,glass);
    }
    this.beam(x,y,x-.49*r,y+.31*r,z+.08,.09*r,.06,glass);
    this.beam(x,y,x+.64*r,y+.37*r,z+.08,.07*r,.06,glass);
  }
  sign(text,y,z,step,color,offset=0){
    const chars={Д:[3,5,5,7,5],5:[7,4,7,1,7],6:[7,4,7,5,7],'-':[0,0,7,0,0]," ":[0,0,0,0,0],Х:[5,5,2,5,5],Б:[7,4,7,5,7],С:[7,4,4,4,7],П:[7,5,5,5,5],Т:[7,2,2,2,2],И:[5,5,7,5,5],Н:[5,5,7,5,5],У:[5,5,7,1,7],М:[5,7,7,5,5],В:[6,5,6,5,6],О:[7,5,5,5,7],К:[5,5,6,5,5],З:[7,1,3,1,7],А:[2,5,7,5,5],Л:[3,5,5,5,5],
      Е:[7,4,6,4,7],Р:[6,5,6,4,4],Ф:[2,7,7,7,2],Й:[2,5,5,7,5]};
    [...text].forEach((ch,i)=>chars[ch].forEach((row,j)=>{
      for(let k=0;k<3;k++)if(row&(4>>k))
        this.box(offset+(4*i+k-2*text.length+1)*step,y+(4-j)*step,z,step,step,.15,color,{glow:color===ivory?7:0});
    }));
  }
}
