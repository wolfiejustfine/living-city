import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalize} from './feeds.js';
import worker from './air-worker.js';
const now=Date.now();
test('precipitation, snow and wind stay in model units',()=>{
 const w=normalize('weather',{current:{time:now/1000,temperature_2m:-3,wind_speed_10m:5,precipitation:.6,interval:900,weather_code:71}},now);
 assert.equal(w.snowMmH,2.4);
 assert.equal(w.windMps,5);
 assert.throws(()=>normalize('weather',{current:{time:now/1000-3800,temperature_2m:-3}},now));
});
test('distinguish unavailable and valid empty reports',()=>{
 assert.throws(()=>normalize('air',{error:'down'},now));
 assert.throws(()=>normalize('river',{},now));
 assert.deepEqual(normalize('air',{time:now,flights:[]},now).rows,[]);
 assert.deepEqual(normalize('river',{type:'FeatureCollection',features:[]},now).rows,[]);
});
test('old or off-map flights disappear',()=>{
 const f={lat:48.53,lon:135.19,flight:'ZZZ42',alt:330,t:now};
 const data={time:now,flights:[f,{...f,lat:50},{...f,t:now-220000}]};
 assert.equal(normalize('air',data,now).rows.length,1);
});
test('AIS signal must be recent and have a valid location',()=>{
 const v={geometry:{coordinates:[135.04,48.47]},properties:{seen:new Date(now).toISOString(),mmsi:123456789,type:60,name:'Test'}};
 const rows=normalize('river',{type:'FeatureCollection',features:[v,{...v,properties:{...v.properties,seen:now-910000}},{...v,geometry:{coordinates:[0,0]}}]},now).rows;
 assert.equal(rows.length,1);assert.equal(rows[0].model,'ferry');
});
test('air gateway shares a snapshot and drops private, flagged and stale data',async t=>{
 let n=0;
 const a={lat:48.53,lon:135.19,flight:'AFL123',hex:'abcdef',seen_pos:1,alt_baro:1200};
 t.mock.method(globalThis,'fetch',async()=>{n++;return Response.json({now,ac:[a,{...a,dbFlags:1},{...a,flight:'PRIVATE'},{...a,seen_pos:90},{...a,lon:80}]})});
 const url=new Request('https://localhost/air.json');
 const d=await (await worker.fetch(url)).json();
 await worker.fetch(url);
 assert.equal(n,1);assert.equal(d.flights.length,1);assert.equal(d.flights[0].alt,366);assert.ok(!d.flights[0].hex);
 assert.equal((await worker.fetch(new Request('https://localhost/other'))).status,404);
});
