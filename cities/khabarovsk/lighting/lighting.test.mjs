import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {decodeTile} from '../../../web/src/engine/codec.ts';
import {surface} from '../motion/river-paths.js';
import {axis,spans} from '../landmarks/bridge.js';
import {palette} from './palette.js';
import {promenade,bridgeLights,lightField,extent} from './promenade.js';

test('dusk lights build gradually and heavy clouds mute the warm tint',()=>{
  assert.equal(palette(45).lamps,0);
  assert.ok(palette(3).lamps>palette(10).lamps);
  assert.ok(palette(3,0).sun[0]>palette(3,1).sun[0]);
  for(let a=-90;a<=90;a++)
    for(const v of Object.values(palette(a)).flat())assert.ok(Number.isFinite(v)&&v>=0);
});
test('bridge halos follow the four lamps of each model span',()=>{
  const row=bridgeLights();
  assert.equal(row.length,4*spans);
  for(const [x,y,z] of row){
    assert.ok(Math.abs(z-axis(x)-5.52)<.06);
    assert.ok(Math.abs(y-68.12)<.001);
  }
});
test('lamp field falls off and never wraps across texture borders',()=>{
  const [x,z,width]=extent,step=width/256;
  const pixels=lightField([[x+step*.5,z+step*.5,40]],256);
  assert.equal(pixels[0],255);
  assert.ok(pixels[1]<255&&pixels[1]>pixels[2]);
  assert.equal(pixels[255],0);
  assert.equal(pixels.at(-1),0);
});
test('promenade follows dry land without overlapping lamps',{skip:!process.env.TILES_DIR},()=>{
  const read=new Map(),row=promenade();
  assert.equal(row.length,84);
  for(const [i,[x,z]] of row.entries()){
    if(i>0)assert.ok(Math.hypot(x-row[i-1][0],z-row[i-1][1])>25);
    const tx=Math.floor(x/1000),ty=Math.floor(-z/1000),key=tx+'_'+ty;
    if(!read.has(key)){
      const buffer=gunzipSync(readFileSync(join(process.env.TILES_DIR,'city','g',key+'.bin.gz')));
      const {wp,wi}=decodeTile(Uint8Array.from(buffer).buffer).s;
      read.set(key,wp?surface(tx*1000+500,-ty*1000-500,wp,wi):()=>undefined);
    }
    assert.equal(read.get(key)(x,z),undefined,'lamp '+i);
  }
});
