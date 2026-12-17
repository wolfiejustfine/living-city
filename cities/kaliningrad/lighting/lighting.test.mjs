import test from 'node:test';
import assert from 'node:assert/strict';
import {every,ttl,modeFor,localTime,condition,scene,normalize,monitor} from './weather.js';
import {palette} from './palette.js';
import {sunMoon} from '../../../web/src/engine/sky.ts';

const now=Date.UTC(2026,11,17,12,20);
function response(ms=now){
 return {latitude:54.701485,longitude:20.498322,current:{time:ms/1000,interval:900,temperature_2m:-1.5,weather_code:73,wind_speed_10m:2.97,wind_direction_10m:316,cloud_cover:100,precipitation:.1,visibility:4520,snow_depth:.04}};
}
test('Time in Kaliningrad crosses midnight independently of device zone',()=>{
 assert.equal(localTime(now),'14:20');
 assert.equal(localTime(Date.UTC(2026,2,12,22,0)),'00:00');
 assert.equal(scene('now',now).hour,14+1/3);
 assert.equal(modeFor('winter'),'now');
});
test('Day, sunset, and night are independent from weather data',()=>{
 const obs=normalize(response(),now),alt=k=>sunMoon(scene(k,now,obs).ms,54.706,20.498).sun.alt;
 assert.ok(alt('day')>40&&alt('sunset')>0&&alt('sunset')<2&&alt('night')<-10);
 for(const k of ['day','sunset','night'])assert.deepEqual(scene(k,now,obs),scene(k,now+60000));

 assert.ok(palette(alt('sunset'),.12).lamps>0);
});
test('Reject stale, future, missing, out-of-area observations',()=>{
 for(const r of [response(now-ttl),response(now+60000),{}, {...response(),latitude:48.48}])assert.throws(()=>normalize(r,now));
 const obs=normalize(response(),now);assert.equal(scene('now',now+ttl,obs).live,false);
 assert.equal(scene('now',now+ttl,obs).w.tempC,undefined);
});
test('Snow rates, cloud cover and WMO fog are handled',()=>{
 const w=normalize(response(),now);
 assert.equal(w.snowMmH,.4);assert.equal(w.cloud,1);assert.equal(w.wx,'snow');assert.equal(condition(48),'fog');
 assert.equal(scene('now',now,w).wet,0);assert.ok(scene('now',now,w).snow>0);
 const d=response();d.current.weather_code=63;assert.ok(scene('now',now,normalize(d,now)).wet>0);
});
test('Polling is rate limited, stops, survives failure and expires',async()=>{
 let time=now,n=0,paint=0;
 const source=monitor(()=>paint++,{now:()=>time,load:async()=>({ok:++n===1,json:async()=>response()})});
 await source.start();await source.poll();assert.equal(n,1);assert.equal(paint,1);
 source.stop();time+=every;await source.poll();assert.equal(n,1);
 await source.start();assert.equal(n,2);assert.ok(source.failed());assert.equal(source.value().tempC,-1.5);
 time=now+ttl;assert.equal(source.value(),null);
});
test('A request cancelled by a hidden tab or preset cannot repaint',async()=>{
 let finish,changes=0;
 const source=monitor(()=>changes++,{now:()=>now,load:()=>new Promise(resolve=>finish=resolve)});
 const pending=source.start();source.stop();
 finish({ok:true,json:async()=>response()});await pending;
 assert.equal(changes,0);assert.equal(source.value(),null);
});
test('Local clock, summer presets and model validity',()=>{
 assert.deepEqual(['day','sunset','night'].map(k=>localTime(scene(k,now).ms)),['14:30','20:51','23:35']);
 const r=response();r.current.cloud_cover=null;assert.throws(()=>normalize(r,now));
 assert.throws(()=>normalize({...response(),current_units:{wind_speed_10m:'km/h'}},now));
 assert.equal(condition(null),'unknown');
 assert.equal(scene('now',now+2700000,normalize(response(),now)).live,false);
});
