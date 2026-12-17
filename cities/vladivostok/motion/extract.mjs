import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {ribbons,measure} from './paths.js';
let routes=[];
const dir=join(process.env.TILES_DIR,'city','g')
for(const key of readdirSync(dir).filter(k=>k.endsWith('.bin.gz')).sort()){
 const [tx,ty]=key.split('.')[0].split('_').map(Number);
 const {s}=decodeTile(Uint8Array.from(gunzipSync(readFileSync(join(dir,key)))).buffer)
 for(const rail of [true,false]){
 for(const path of ribbons({cx:tx*1000+500,cz:-ty*1000-500},s,rail,!rail)){
 const points=measure(path.points);
 routes.push([key.split('.')[0],path.kind,path.width,Math.round(points.at(-1)[3]),points])
 }}
}
// Pin both endpoints and material. A changed bake should fail loudly rather than
// sending a train onto an adjacent track or using a parallel road for bicycles.
export function extract(...parts){
 let path=[];
 for(const [kind,x,z,u,v] of parts){
  const found=routes.filter(([,k,,,p])=>k===kind&&Math.hypot(p[0][0]-x,p[0][2]-z)<1&&Math.hypot(p.at(-1)[0]-u,p.at(-1)[2]-v)<1);
  if(found.length!==1)throw Error('Check segment '+[kind,x,z,u,v]);
  const points=found[0][4];
  if(path.length&&Math.hypot(...path.at(-1).map((a,i)=>a-points[0][i]))>.16)throw Error('Gap');
  path.push(...points.slice(path.length?1:0).map(p=>p.slice(0,3)));
 }
 return path;
}
const xy=(...args)=>extract(...args).map(([x,,z])=>[x,z]);
const tracks=extract([35,-3813,-114,-3000,-748],[35,-3000,-748,-2792,-1000],[35,-2792,-1000,-2731,-1233]);
const walks={
 quay:xy([17,-1397,-1411,-1067,-1468],[17,-1067,-1468,-1000,-1443],[17,-1000,-1443,-848,-1388]),
 island:xy([28,-773,9674,-847,9000],[28,-847,9000,-1000,8840],[28,-1000,8840,-1371,8539]),
 campus:xy([17,-1030,7804,-1840,7376]),
 fokina:xy([17,-2627,-1947,-2831,-2000])
};
for(const [file,data] of [['../people/routes.json',walks],['rails.json',tracks]]){
 const dest=new URL(file,import.meta.url),src=JSON.stringify(data)+'\n';
 if(process.argv.includes('--check')){
  if(readFileSync(dest,'utf8')!==src)throw Error('Geometry changed in '+file);
 }else writeFileSync(dest,src);
}
