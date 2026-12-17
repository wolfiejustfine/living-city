import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tower} from './index.js';
test('The lighthouse silhouette stays on its footprint',()=>{
 const g=tower(),a=g.getAttribute('position');
 for(let i=0;i<a.count;i++){
   assert.ok(Number.isFinite(a.getY(i)));
   assert.ok(Math.hypot(a.getX(i),a.getZ(i))<4.48);
 }
 assert.ok(g.boundingBox.max.y>23&&g.boundingBox.max.y<24);
 assert.equal(g.getAttribute('col').count,a.count);
});
