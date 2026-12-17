import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {extent,bottom,top} from './visibility.js';
test('Every distant terrain, water and roof vertex fits the culling volume',()=>{
 const dir=process.env.TILES_DIR+'/city/';
 const {tiles}=JSON.parse(readFileSync(dir+'meta.json'));
 let count=0;
 for(const kind of 'fl')for(const [x,y] of tiles[kind]){
  const buf=gunzipSync(readFileSync(dir+kind+'/'+x+'_'+y+'.bin.gz'));
  const {s}=decodeTile(Uint8Array.from(buf).buffer);
  for(const a of [s.bp,s.wp,s.op,s.p])if(a)for(let k=0;k<a.length;k+=4){
   assert.ok(Math.abs(a[k])<extent*16&&Math.abs(a[k+2])<extent*16&&a[k+1]>bottom*16&&a[k+1]<top*16);
   count++;
  }
 }
 assert.ok(count>0);
 console.log('Far vertices inside conservative bounds',count);
});
