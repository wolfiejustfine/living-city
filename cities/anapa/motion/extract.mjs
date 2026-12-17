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

// Terminal track at Anapa, pedestrian promenades, cycleway OSM 700532578,
// Pionersky Avenue including the 24 m crossing of Anapka (OSM 38631289).
const tracks=extract([35,-807,-3000,-57,-2059]);
const walks={
 quay:xy([17,-990,3891,-619,3939]),
 cape:xy([17,-1549,4936,-1617,4369]),
 beach:xy([17,-539,3894,-146,3549]),
 bike:xy([28,137,1009,319,2000],[28,319,2000,291,2846])
};
const avenue=extract([30,112,1015,275,1727],[30,275,1727,300,2000],[30,300,2000,297,2264],
 [30,297,2264,295,2403],[30,295,2403,267,2873],[30,267,2873,259,2966],
 [30,259,2966,258,2990],[30,258,2990,258,3000],[30,258,3000,231,3094],[30,231,3094,134,3355]);
for(const [file,data] of [['../people/routes.json',walks],['rails.json',tracks],['avenue.json',avenue]]){
 const dest=new URL(file,import.meta.url),src=JSON.stringify(data)+'\n';
 if(process.argv.includes('--check')){
  if(readFileSync(dest,'utf8')!==src)throw Error('Geometry changed in '+file);
 }else writeFileSync(dest,src);
}
