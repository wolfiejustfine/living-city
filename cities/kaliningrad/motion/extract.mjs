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
 for(const [rail,walk] of [[true,false],[false,true],[false,false]]){
 for(const path of ribbons({cx:tx*1000+500,cz:-ty*1000-500},s,rail,walk)){
 const points=measure(path.points);
 routes.push([key.split('.')[0],path.kind,path.width,Math.round(points.at(-1)[3]),points,path.info])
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
  if(path.length){
    const a=path.at(-1),b=points[0];
    if(Math.hypot(a[0]-b[0],a[2]-b[2])>.16||Math.abs(a[1]-b[1])>(kind===30?.75:.16))throw Error('Gap');
    // Keep the higher deck over the river at each end of the bridge.
    a[1]=Math.max(a[1],b[1]);
  }
  path.push(...points.slice(path.length?1:0).map(p=>p.slice(0,3)));
 }
 return path;
}
const xy=(...args)=>extract(...args).map(([x,,z])=>[x,z]);

const tracks=extract([35,1395,2577,1000,2505],[35,1000,2505,500,2000],[35,500,2000,381,1728]);
const walks={island:xy([28,983,21,579,0]), north:xy([28,527,0,994,0]),
 quay:xy([28,1132,443,1105,173],[28,1105,173,1053,26]),bike:xy([28,1065,25,1243,600])};
const avenue=extract([31,512,185,677,-399]);
for(const [file,data] of [['../people/routes.json',walks],['rails.json',tracks],['avenue.json',avenue]]){
 const dest=new URL(file,import.meta.url),src=JSON.stringify(data)+'\n';
 if(process.argv.includes('--check')){
  if(readFileSync(dest,'utf8')!==src)throw Error('Geometry changed in '+file);
 }else writeFileSync(dest,src);
}
