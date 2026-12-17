import {U} from '../../../web/src/engine/env.ts';
import {applySky,phenology} from '../../../web/src/engine/sky.ts';
import {Weather} from '../../../web/src/engine/weather.ts';
import {tr,t} from '../i18n/ui.js';
import {modeFor,scene,localTime,monitor} from './weather.js';
import {palette} from './palette.js';
import {harbour} from './harbour.js';

export function lighting(engine,reduced){
 const updateRiver=harbour(engine);
 // Keep the marine plane at the local zero. No live tide data.
 U.uTide.value=0;U.uTrafficOn.value=0;
 const particles=new Weather(engine);
 let calendarDate;
 let mode=modeFor(new URL(location.href).searchParams.get('light')),air={},lastApplied='';
 const $=q=>document.querySelector(q),buttons=[...document.querySelectorAll('[data-light]')];
 const feed=monitor(()=>refresh());
 const date=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kaliningrad',day:'2-digit',month:'2-digit'});
 function refresh(){
   const now=Date.now(),obs=navigator.onLine?feed.value():null,state=scene(mode,now,obs);
   const {ms,w,snow,wet,hour,live}=state;
   const stamp=[mode,Math.floor(ms/60000),w.t,w.cloud,w.windMps,w.tempC,w.wx,w.visibilityM,w.windDir,w.precipMmH,w.snowDepthM].join('/');
   if(lastApplied!==stamp){
     lastApplied=stamp;air=w;calendarDate=new Date(ms+7200000);
     const sky=applySky(ms,w,{...phenology(ms+7200000),snow,wet});
     updateRiver(ms,sky.alt);
     const tone=palette(sky.alt,w.cloud);
     for(const [key,factors] of [['uSunCol',tone.sun],['uSkyCol',tone.sky],['uGndCol',tone.ground],['uFogCol',tone.fog]]){
       const c=U[key].value;c.set(c.x*factors[0],c.y*factors[1],c.z*factors[2]);
     }
     U.uFogDen.value*=tone.haze;
     if(w.wx==='fog'){
       U.uFogCol.value.multiplyScalar(.84);
       U.uHaze.value=Math.min(.85,U.uHaze.value);
     }
     U.uHour.value=hour;U.uLamps.value=Math.max(U.uLamps.value,tone.lamps);
     engine.night=sky.night;engine.soft=sky.alt<11?.70:0;
     const dusk=Math.max(0,1-Math.abs(sky.alt-1)/11);
     engine.exposure=.99+.29*dusk+sky.night*1.04;
     engine.sDirty=true;
     particles.snow=Math.min(.8,Math.sqrt(w.snowMmH||0)*.62);
     particles.rain=Math.min(.85,Math.sqrt((w.precipMmH||0)-(w.snowMmH||0))*.5);
     if(reduced.matches){
        particles.rain=particles.snow=0;
        particles.update(40,air);
     }
     if(location.search.includes('inspect'))Object.assign($('#skystrip').dataset,{alt:sky.alt,lamps:U.uLamps.value,wet,snow,wind:w.windMps});
   }
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.light===mode));

   const strip=$('#skystrip'),line=$('#conditions');
   strip.dataset.mode=mode;strip.dataset.weather=live?'model':mode==='now'?'fallback':'preset';
   const clock=localTime(ms);
   $('#when').textContent=clock;$('#when').dateTime=clock;
   const temp=live?new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1}).format(w.tempC)+' °C':'';
   line.textContent=live?[temp,t(w.wx),tr('модель ','model ')+localTime(w.t)].join(' · '):
     mode==='now'?(feed.failed()||!navigator.onLine?t('noWeather'):t('loadingWeather')):t('preset');
   $('#weatherInfo').textContent=live?[tr('Калининград','Kaliningrad')+' '+clock,
     tr('Модель Open-Meteo','Open-Meteo model')+' '+date.format(w.t)+' '+localTime(w.t),
     temp,t(w.wx),tr('ветер ','wind ')+new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1}).format(w.windMps)+tr(' м/с',' m/s')].join(' · '):
     mode==='now'?t('fallbackInfo'):t('presetInfo');
   $('#conditionsButton').setAttribute('aria-label',t('weatherDetails')+' · '+clock+' · '+line.textContent);
 }
 function connect(){
   if(document.hidden||mode!=='now'||!navigator.onLine)feed.stop();
   else feed.start();
   if(!document.hidden)refresh();
 }
 function select(k){
   mode=modeFor(k);
   try{const u=new URL(location.href);u.searchParams.set('light',mode);history.replaceState(null,'',u)}catch{}
   connect();
 }
 for(const b of buttons)b.onclick=()=>select(b.dataset.light);

 $('#conditionsButton').onclick=()=>{$('dialog').showModal();$('dialog').scrollTop=0};
 document.addEventListener('visibilitychange',connect);
 addEventListener('offline',connect);
 addEventListener('online',()=>{connect();if(!document.hidden&&mode==='now'&&!feed.value())feed.retry()});
 reduced.addEventListener('change',()=>{lastApplied='';refresh()});
 setInterval(()=>{if(!document.hidden&&mode==='now'){feed.poll();refresh()}},10000);
 engine.onFrame.push(dt=>{particles.cloudsOn=!reduced.matches&&['high','medium'].includes(engine.tier);particles.update(reduced.matches?0:dt,air)});
 connect();
 return {refresh,calendar(){return calendarDate}};
}
