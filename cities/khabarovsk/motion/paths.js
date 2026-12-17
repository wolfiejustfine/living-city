// Read paired left and right vertices of each deck in a decoded Living City tile.
// The triangle index distinguishes ribbons from rounded caps, land and skirts.
export function ribbons(tile, sections, railway=false, walking=false) {
  const paths=[];
  for(const layer of ['o','s']){
    const p=sections[layer+'p'], a=sections[layer+'a'], indices=sections[layer+'i'];
    if(!p||!a||!indices)continue;
    const point=k=>[tile.cx+(p[k]+p[k+4])/32,(p[k+1]+p[k+5])/32,tile.cz+(p[k+2]+p[k+6])/32,p[k+3]/4];
    let last=-1, path;
    for(let i=0;i+5<indices.length;i+=3){
      const start=indices[i+2], k=start*4, kind=a[k], info=a[k+3];
      if(walking ? (kind!==17&&kind!==28) : railway ? (kind!==35||info!==0) : (kind<30||kind>32||info>=250))continue;
      if(indices[i]!==start+1||indices[i+1]!==start+3||indices[i+3]!==start||indices[i+5]!==start+2||a[k+1]!==0||a[k+5]!==255)continue;
      if(last!==start){
        path={kind,info,width:a[k+2]/4,points:[point(k)]};
        paths.push(path);
      }
      // Encoded chainage is quantized to 25 cm and saturates at 8191.75 m.
      const next=point(k+8), prev=path.points.at(-1);
      if(next[3]<=prev[3]){
        const ds=Math.hypot(next[0]-prev[0],next[2]-prev[2]);
        if(ds>0){next[3]=prev[3]+ds;path.points.push(next);}
      }else path.points.push(next);
      last=start+2;
      i+=3;
    }
  }
  return paths.filter(path=>path.points.length>1);
}

// Typical relative demand by local hour, following the original city renderer.
const profile=[.1,.06,.05,.05,.08,.2,.46,.78,.84,.66,.58,.6,.64,.64,.7,.8,.9,.92,.76,.58,.46,.38,.28,.18];
export function demand(hour,day){
  const h=Math.floor(hour);
  return (profile[h]+(profile[(h+1)%24]-profile[h])*(hour-h))*([0,6].includes(day)?.78:1);
}

export function measure(points){
  let s=0;
  return points.map(([x,y,z],i)=>{
    if(i)s+=Math.hypot(x-points[i-1][0],z-points[i-1][2]);
    return [x,y,z,s];
  });
}
export function nearest(path,x,z){
  const d=p=>Math.hypot(p[0]-x,p[2]-z);
  return path.reduce((a,b)=>d(a)<d(b)?a:b)[3];
}
export function sample(path,s){
  let l=0,r=path.length-1;
  if(s<path[l][3]||s>path[r][3])return;
  while(r>l+1){
    const m=(l+r)>>1;
    if(path[m][3]<=s)l=m;else r=m;
  }
  const [x,y,z,start]=path[l],[X,Y,Z,end]=path[r];
  const f=(s-start)/(end-start);
  return [x+(X-x)*f,y+(Y-y)*f,z+(Z-z)*f,end-start];
}

// Independent time offsets let each passenger service brake for the platform,
// dwell for eight seconds and accelerate again without stopping other trains.
export function passengerDistance(t){
  const u=Math.max(-t,t-8,0);
  return Math.sign(t)*(u<20?.4*u*u:16*(u-10));
}

function hash(i){
  i=Math.imul(i^(i>>>16),0x45d9f3b);
  i=Math.imul(i^(i>>>16),0x45d9f3b);
  return ((i^(i>>>16))>>>0)/4294967296;
}

export function traffic({kind,info,width,points},time,density,put){
  const n=Math.max(1,info&15), laneWidth=(width-(kind===31?1.6:kind===32?2.4:2))/n;
  const gap=kind===32?40:kind===31?30:47;
  const limit=density*(kind===30?.6:1);
  if(laneWidth<1.8)return;
  for(let lane=0;lane<n;lane++){
    const dir=(info&16)||lane>=Math.floor(n/2)?1:-1;
    const offset=(lane+.5-n/2)*laneWidth;
    const key=info*131+lane*37+kind;
    const speed=(kind===32?19:kind===31?10:7)*(.9+.2*hash(key));
    const phase=time*speed*dir+gap*hash(key+9);
    const end=points.at(-1)[3];
    for(let i=Math.floor((points[0][3]-phase)/gap); i*gap+phase<end;i++){
      const seed=hash(i+key*101);
      if(seed>=limit)continue;
      const s=(i+.25+.5*hash(i-key))*gap+phase;
      if(s<points[0][3]||s>=end)continue;
      const [x,y,z]=sample(points,s);
      const a=sample(points,Math.max(points[0][3],s-1.6));
      const b=sample(points,Math.min(end,s+1.6));
      const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz);
      if(len<.1)continue;
      put(x-offset*dz/len,y,z+offset*dx/len,dir*dx,dir*(b[1]-a[1]),dir*dz,hash(i+key*59));
    }
  }
}
