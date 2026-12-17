// Recover the editable engine tile layout from this city's local static bundle.
import {readFileSync as read, writeFileSync as write, mkdirSync, existsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync,gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const src=resolve(process.argv[2]||'release/kaliningrad');
const out=resolve(process.env.TILES_DIR||'.geo/tiles/kaliningrad','city');
assert(!existsSync(out),'Choose an empty TILES_DIR. No existing city will be overwritten.');
const hash=a=>createHash('sha256').update(a).digest('hex').slice(0,16);
const file=read(join(src,'index.html'),'utf8').match(/src="\.\/(map-[a-f0-9]{16}\.js)"/)[1];
const raw=read(join(src,file));
assert.equal(file,'map-'+hash(raw)+'.js');
const header=raw.toString('utf8',0,raw.indexOf(10));
const {index,packs}=JSON.parse(header.match(/^const MAP_FILES=(.*);$/)[1]);
const data=packs.map(path=>{
  assert(/^data\/[a-f0-9]{16}\.bin$/.test(path));
  const a=read(join(src,path));assert.equal(path,'data/'+hash(a)+'.bin');return a;
});
const slice=([i,k,n])=>data[i].subarray(k,k+n);
assert.equal(JSON.parse(gunzipSync(slice(index['meta.json']))).city,'kaliningrad');
for(const [key,ref] of Object.entries(index)){
  assert(/^(?:meta\.json|places\.json|height\.bin|shore\.bin|[gfbmlt]\/-?\d+_-?\d+\.bin)$/.test(key));
  const path=join(out,key),bytes=slice(ref),unpacked=gunzipSync(bytes);
  mkdirSync(dirname(path),{recursive:true});write(path+'.gz',bytes);
  if(key.endsWith('.json'))write(path,unpacked);
}
mkdirSync(join(out,'tours'),{recursive:true});
write(join(out,'tours/tours.json'),read(new URL('../tours.json',import.meta.url)));
write(join(out,'shapes.json'),'{"rail":{},"bus":{}}');
write(join(out,'shapes.json.gz'),gzipSync(read(join(out,'shapes.json'))));
console.log('Restored',Object.keys(index).length,'assets');
