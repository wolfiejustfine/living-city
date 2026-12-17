// Regenerate after rebaking the ground tiles. Select paths by endpoints and
// material, not tile order. See the Khabarovsk README for the command.
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {ribbons} from '../motion/paths.js';

const cache=new Map();
function path(tx,ty,kind,x,z,endX,endZ){
  const key=tx+'_'+ty;
  if(!cache.has(key)){
    const bytes=gunzipSync(readFileSync(join(process.env.TILES_DIR,'city','g',key+'.bin.gz')));
    const {s}=decodeTile(Uint8Array.from(bytes).buffer);
    cache.set(key,ribbons({cx:tx*1000+500,cz:-ty*1000-500},s,false,true));
  }
  const match=cache.get(key).filter(p=>p.kind===kind&&Math.hypot(p.points[0][0]-x,p.points[0][2]-z)<1.5&&
     Math.hypot(p.points.at(-1)[0]-endX,p.points.at(-1)[2]-endZ)<1.5);
  if(match.length!==1)throw Error('Check path at '+[x,z]);
  return match[0].points.map(([x,,z])=>[+x.toFixed(2),+z.toFixed(2)]);
}
const lines={
  amur:[...path(-2,-2,17,-1000,1218,-1203,1000),...path(-2,-1,17,-1203,1000,-1943,0).slice(1),...path(-2,0,17,-1943,0,-1756,-375).slice(1)],
  dynamo:[...path(0,0,17,458,-391,672,-144),...path(0,0,17,672,-144,744,-36).slice(1)],
  park:path(0,0,28,440,-347,455,-384),
  grove:path(0,0,28,562,0,557,-246),
  south:path(0,0,28,491,-22,663,-26),
  ponds:path(0,-1,28,706,0,537,115),
  boulevard:path(0,-1,28,491,262,820,0).slice(2),
  gaidar:path(0,0,28,296,-462,233,-536),
  garden:path(0,0,28,379,-376,308,-450).slice(1),
  museum:path(-2,-1,28,-1473,744,-1260,820),
  beach:path(-2,-1,28,-1318,874,-1232,950),
  circle:path(-2,-1,28,-1901,118,-1901,118)
};
writeFileSync(new URL('./routes.json',import.meta.url),JSON.stringify(lines)+'\n');
