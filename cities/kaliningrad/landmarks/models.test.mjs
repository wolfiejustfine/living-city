import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {cathedral,crane,landmarks} from './index.js';
import cranes from '../cranes.json' with {type:'json'};
test('Kant Island silhouette and quay cranes',()=>{
 const c=cathedral(),k=crane();
 assert.equal(c.boundingBox.max.y,50.75);
 assert.ok(c.boundingBox.min.x>=-45 && c.boundingBox.max.x<=55);
 assert.ok(k.boundingBox.max.y<40);
 assert.equal(new Set(cranes.map(p=>p[3])).size,18);
 for(const g of [c,k]) for(const attr of Object.values(g.attributes))
  assert.ok(attr.array.every(Number.isFinite));
});

test('Warm cathedral walls, lit windows and cool crane metal',()=>{
 const glow=geo=>new Set(geo.attributes.glow.array);
 const engine={scene:new Group(),city:{height:()=>2},rig:{},casters:[]};
 landmarks(engine);
 const byId=id=>engine.casters.find(m=>m.userData.site===id);
 assert.equal(byId('port').count,18);
 const a=glow(byId('cathedral').geometry),b=glow(byId('port').geometry);
 assert.ok(a.has(8)&&a.has(1)&&a.has(7));
 assert.ok(b.has(9)&&b.has(7));
});
