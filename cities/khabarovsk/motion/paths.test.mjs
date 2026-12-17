import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {measure,nearest,sample,passengerDistance,demand,traffic,ribbons} from './paths.js';

test('daily peaks, lower weekend volumes and continuous midnight',()=>{
  assert.ok(demand(8,1)>demand(13,1));
  assert.ok(demand(17,1)>demand(3,1));
  assert.ok(demand(17,6)<demand(17,5));
  assert.ok(Math.abs(demand(23.999,4)-demand(0,5))<.001);
});
test('passenger train decelerates, dwells and departs without a jump',()=>{
  assert.equal(passengerDistance(-20),-160);
  assert.equal(passengerDistance(-5),-10);
  for(const t of [0,4,8])assert.equal(passengerDistance(t),0);
  assert.equal(passengerDistance(13),10);
  assert.equal(passengerDistance(28),160);
  for(let t=-40;t<50;t++){
    const ds=passengerDistance(t+1)-passengerDistance(t);
    assert.ok(ds>=0&&ds<=16);
  }
});
test('each line crosses the bridge, one tunnel and the station in order',()=>{
  for(const line of JSON.parse(readFileSync(new URL('rails.json',import.meta.url)))){
    const path=measure(line);
    const bridge=nearest(path,-5108,-6266),station=nearest(path,221,-1880);
    const gaps=path.filter((p,i)=>i>0&&p[3]-path[i-1][3]>100);
    assert.equal(gaps.length,1);
    assert.ok(bridge<gaps[0][3]&&gaps[0][3]<station);
    assert.ok(sample(path,gaps[0][3]-150)[3]>300);
    assert.ok(path.at(-1)[3]>21000);
    for(const [s,x,z] of [[bridge,-5108,-6266],[station,221,-1880]]){
      const p=sample(path,s);
      assert.ok(Math.hypot(p[0]-x,p[2]-z)<40);
    }
    assert.equal(sample(path,-1),undefined);
    assert.equal(sample(path,path.at(-1)[3]+1),undefined);
  }
});
test('road tile seams preserve lane, position, direction and colour',()=>{
  const cars=(start,end,info=2)=>{
    const data=[];
    traffic({kind:31,width:8,info,points:[[start,3,0,start],[end,3,0,end]]},12,.95,(...p)=>data.push(p));
    return data.sort((a,b)=>a[0]-b[0]);
  };
  const full=cars(0,1000),split=[...cars(0,500),...cars(500,1000)];
  assert.ok(full.length>40);
  assert.equal(full.length,split.length);
  for(const [i,p] of full.entries()){
    assert.ok(p[2]*p[3]>0);
    assert.ok(Math.abs(split[i][0]-p[0])<1e-6);
    assert.equal(p[6],split[i][6]);
  }
  assert.ok(cars(0,1000,18).every(p=>p[3]>0));
});
test('saturated distance field still produces a finite path',()=>{
  const [p]=ribbons({cx:0,cz:0},{
    op:[0,0,-64,32767,0,0,64,32767,160,0,-64,32767,160,0,64,32767],
    oa:[30,0,32,2,30,255,32,2],oi:[1,3,0,0,3,2]
  });
  assert.equal(p.points[1][3]-p.points[0][3],10);
  assert.equal(sample(p.points,8196.75)[0],5);
});
