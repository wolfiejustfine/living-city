import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {seaLine} from './sea.js';
const tris=[],paths={};
for(const tx of [0,1])for(const ty of [-1,0]){
 const {s}=decodeTile(Uint8Array.from(gunzipSync(readFileSync(join(process.env.TILES_DIR,'city/g',tx+'_'+ty+'.bin.gz')))).buffer);
 const p=s.sp;
 for(let j=0;j<s.si.length;j+=3){
  const tri=[];
  for(let k=j;k<j+3;k++){
   const i=s.si[k]*4;
   tri.push([tx*1000+500+p[i]/16,ty*1000+500-p[i+2]/16,p[i+1]/16]);
  }
  if(tri.some(([x,y])=>x>390&&x<1100&&y>-140&&y<350))tris.push(tri);
 }
}
for(const id of ['launch','harbour']){
 const line=seaLine(id),points=[];
 for(let s=0;s<line.length;s+=.35){
  const {x,z,dx,dz}=line.at(s);points.push([x,-z,dx,-dz]);
 }
 paths[id]=points;
}
console.log(JSON.stringify({tris,paths}));
