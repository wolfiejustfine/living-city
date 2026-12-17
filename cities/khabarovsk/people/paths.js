import {measure,sample} from '../motion/paths.js';
import lines from './routes.json' with {type:'json'};

const tau=2*Math.PI;
export const paths=Object.entries(lines).map(([id,line])=>{
  const points=measure(line.map(([x,z])=>[x,0,z]));
  const length=points.at(-1)[3];
  return {id,points,length,wide:id==='amur'||id==='dynamo'};
});
export function nearestOn(path,x,z){
  const pts=path.points;
  let best=Infinity,at=0,nx=0,nz=0;
  for(let i=1;i<pts.length;i++){
    const [a,,b,d]=pts[i-1],[u,,v,e]=pts[i],dx=u-a,dz=v-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/((e-d)**2)));
    const dist=Math.hypot(x-a-dx*t,z-b-dz*t);
    if(dist<best){best=dist;at=d+t*(e-d);nx=a+dx*t;nz=b+dz*t;}
  }
  return {at,dist:best,nx,nz};
}
function lane(path,s,r){
  const p=sample(path.points,s);
  const a=sample(path.points,Math.max(0,s-1.6)),b=sample(path.points,Math.min(path.length,s+1.6));
  const len=Math.hypot(b[0]-a[0],b[2]-a[2])||1;
  const dx=(b[0]-a[0])/len,dz=(b[2]-a[2])/len;
  return {x:p[0]-dz*r,z:p[2]+dx*r,dx,dz};
}
// Each out-and-back circuit has two lanes with a half-circle at either end.
// The wider promenade puts bikes in the centre and pedestrians on the edges.
export function circuit(path,r){
  const turn=Math.PI*r,straight=path.length-2*r,half=straight+turn;
  const length=half*2;
  function at(s){
    s=((s%length)+length)%length;
    const dir=s<half?1:-1;
    const u=s%half;
    if(u<=straight){
      const p=lane(path,dir>0?r+u:path.length-r-u,dir*r);
      p.dx*=dir;p.dz*=dir;return p;
    }
    const p=lane(path,dir>0?path.length-r:r,0),angle=(u-straight)/r;
    const c=Math.cos(angle)*dir,b=Math.sin(angle)*dir;
    return {x:p.x+r*(b*p.dx-c*p.dz),z:p.z+r*(b*p.dz+c*p.dx),
      dx:c*p.dx+b*p.dz,dz:c*p.dz-b*p.dx};
  }
  return {at,length,offset:(x,z)=>nearestOn(path,x,z).at-r};
}

const activity=[.1,.05,.03,.02,.025,.06,.16,.29,.45,.53,.65,.72,.83,.85,.8,.82,.9,1,1,.91,.76,.55,.35,.19];
export function footfall(hour,day,bike,winter){
  const h=((hour%24)+24)%24,j=Math.floor(h);
  const rate=activity[j]+(activity[(j+1)%24]-activity[j])*(h-j);
  const weekend=day===0||day===6;
  return Math.min(1,rate*(weekend&&h>9&&h<20?1.19:1)*(winter?(bike?.12:.69):1)*(bike&&h<7?.38:1));
}

// Clothing and spacing stay stable when the camera moves or a tile reloads.
export function groups(){
  const list=[];
  for(const [index,path] of paths.entries())for(const bike of [false,true]){
    if(bike&&!path.wide)continue;
    const route=circuit(path,path.wide?(bike?.58:1.55):.39);
    const speed=bike?(index?3.45:4.15):1.23+.18*Math.sin(index*3.4);
    const count=Math.floor(route.length/(bike?49:path.wide?10.2:18.5));
    const slots=Array.from({length:count},(_,i)=>{
      const seed=((i*43+index*71+17)%113)/113;
      return {offset:(i+.38*Math.sin(i*84.84+index))*route.length/count,
        seed,threshold:(i*.61803399+index*.17+.21)%1,phase:seed*tau};
    });
    list.push({id:path.id,bike,route,speed,slots});
  }
  return list;
}

// Match the visible terrain triangles. Footpath overlays only add colour.
// Pre-index the 32x32 terrain cells so each moving foot needs a few tests.
export function ground(tile,s){
  const p=s.bp,ind=s.bi,cells=new Map();
  if(!p||!ind)return ()=>undefined;
  const bin=v=>Math.max(0,Math.min(31,Math.floor((v+8000)/500)));
  for(let i=0;i<ind.length;i+=3){
    const a=ind[i]*4,b=ind[i+1]*4,c=ind[i+2]*4;
    const x0=bin(Math.min(p[a],p[b],p[c])),x1=bin(Math.max(p[a],p[b],p[c]));
    const z0=bin(Math.min(p[a+2],p[b+2],p[c+2])),z1=bin(Math.max(p[a+2],p[b+2],p[c+2]));
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      const key=x+z*32;
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(i);
    }
  }
  return (x,z)=>{
    const X=(x-tile.cx)*16,Z=(z-tile.cz)*16;
    for(const i of cells.get(bin(X)+32*bin(Z))||[]){
      const a=4*ind[i],b=4*ind[i+1],c=4*ind[i+2];
      const dx=X-p[a],dz=Z-p[a+2],bx=p[b]-p[a],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cz=p[c+2]-p[a+2];
      const d=bx*cz-bz*cx;
      if(!d)continue;
      const u=(dx*cz-dz*cx)/d,v=(dz*bx-dx*bz)/d;
      if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)return (p[a+1]+u*(p[b+1]-p[a+1])+v*(p[c+1]-p[a+1]))/16;
    }
  };
}

// Long pedestrian strips can cut through a sloping terrain triangle. Resample
// their paired edges only in the walking areas. Preserve all road and rail indices.
export function fitPaths(t,s,height){
  const {op:p,oa:a,oi:indices}=s;
  if(!p||!indices)return;
  const verts=[],attrs=[],out=[],base=p.length/4;
  function fit(i){
    const y=height(t.cx+p[i]/16,t.cz+p[i+2]/16);
    if(y!==undefined)p[i+1]=Math.round(y*16)+1;
  }
  for(let i=0;i<indices.length;i+=3){
    const j=indices[i+2],k=4*j;
    if((a[k]!==17&&a[k]!==28)||indices[i]!==j+1||indices[i+1]!==j+3||
       indices[i+3]!==j||indices[i+4]!==j+3||indices[i+5]!==j+2||a[k+1]!==0||a[k+5]!==255){
      out.push(indices[i],indices[i+1],indices[i+2]);continue;
    }
    const n=Math.ceil(Math.hypot(p[k+8]-p[k],p[k+10]-p[k+2])/48);
    for(let b=k;b<k+16;b+=4)fit(b);
    let from=j;
    for(let h=1;h<n;h++){
      const to=base+verts.length/4;
      for(const b of [k,k+4]){
        const lerp=d=>Math.round(p[b+d]+(p[b+8+d]-p[b+d])*h/n);
        const x=lerp(0),z=lerp(2),y=height(t.cx+x/16,t.cz+z/16);
        verts.push(x,y===undefined?lerp(1):Math.round(y*16)+1,z,lerp(3));
        attrs.push(a[b],a[b+1],a[b+2],a[b+3]);
      }
      out.push(from+1,to+1,from,from,to+1,to);from=to;
    }
    out.push(from+1,j+3,from,from,j+3,j+2);i+=3;
  }
  if(!verts.length)return;
  s.op=new Int16Array(p.length+verts.length);s.op.set(p);s.op.set(verts,p.length);
  s.oa=new Uint8Array(a.length+attrs.length);s.oa.set(a);s.oa.set(attrs,a.length);
  s.oi=base+verts.length/4>65535?new Uint32Array(out):new Uint16Array(out);
}
