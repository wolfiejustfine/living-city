import {tuneSky} from '../lighting/index.js';
import {t as tr,isEnglish,place} from '../i18n/ui.js';
import { Matrix4, Color, Vector3, Group } from 'three';
import { toX, toZ } from '../../../shared/geo.ts';
import { Weather } from '../../../web/src/engine/weather.ts';
import { applySky, phenology } from '../../../web/src/engine/sky.ts';
import { U } from '../../../web/src/engine/env.ts';
import { MODELS, Batch } from '../../../web/src/live/models.ts';
import { subscribe, feeds, fresh } from './feeds.js';

const $=s=>document.querySelector(s);
const time=new Intl.DateTimeFormat('ru-RU',{timeZone:'Asia/Vladivostok',hour:'2-digit',minute:'2-digit'});
const clock=t=>time.format(t);
const temp=t=>Math.round(t)+' °C';
export function attach({en,close,go,show,light,reduced,river}){
  const panel=$('#feed'), pulse=$('#pulse'), transit=$('#transit');
  const weather=new Weather(en), reports={}, failed={};
  let mode='now';
  function hide(){panel.hidden=true; pulse.setAttribute('aria-expanded','false')}
  pulse.onclick=()=>{
    const open=panel.hidden; close();
    if(open){panel.hidden=false;pulse.setAttribute('aria-expanded','true')}
  };
  $('#feed .close').onclick=hide;
  $('#bus').onclick=()=>{
    transit.showModal();
    $('#transit iframe').src=$('#transit a').href;
  };
  $('#transit .close').onclick=()=>transit.close();
  transit.onclose=()=>$('#transit iframe').removeAttribute('src');
  function sun(){
    const w=reports.weather||{}, t=Date.now();
    const snow=Math.min(1,(w.snowDepthM||0)/.12);
    const wet=Math.min(1,(w.precipMmH||0)/2);
    const s=applySky(t,w,{...phenology(t),snow,wet});
    tuneSky(s,w.cloud);
    U.uHour.value=((t/3600000)+10)%24;
    en.night=s.night;en.soft=.25+s.night*.55;
    en.exposure=1.02+1.09*s.night+.23*(w.cloud||0);
    en.sDirty=true;
    weather.snow=reduced.matches?0:Math.min(1,(w.snowMmH||0)/2);
    weather.rain=reduced.matches?0:Math.min(1,((w.precipMmH||0)-(w.snowMmH||0))/3);
  }
  function select(m){
    mode=m;
    if(m==='now')river.season(m);
    if(m==='now')sun();
    else {weather.rain=weather.snow=0;light(mode)}
    for(const b of document.querySelectorAll('[data-sun]'))b.setAttribute('aria-pressed',String(b.dataset.sun===mode));
  }
  for(const b of document.querySelectorAll('[data-sun]'))b.onclick=()=>select(b.dataset.sun);
  select('now');
  const batch=new Map(), group=new Group(), mat=new Matrix4(), color=new Color(), point=new Vector3();
  en.scene.add(group);
  const marks=new Map();
  function focus(v){
    close();
    const a=v.model==='narrow';
    go({x:toX(v.lon),z:toZ(v.lat),dist:a?Math.max(1450,3800+v.alt*.22):780,tilt:a?81:44});
    show(()=>[tr(a?'Снимок ADS-B':'Снимок AIS'),trackName(v),isEnglish()?
      'Position at '+clock(v.t)+' local time. '+(a?'Reported altitude about '+v.alt+' m. Source: adsb.lol.':'Source: '+v.source+' · Open Waters AIS.'):
      'Позиция в '+clock(v.t)+' по Хабаровску. '+(a?'Высота по данным рейса около '+v.alt+' м. Источник adsb.lol.':'Источник '+v.source+' · Open Waters AIS.')]);
  }
  const trackName=v=>['Буксир','Судно'].includes(v.name)?tr(v.name):place(v.name);
  const stale=() => isEnglish()?' · update unavailable':' · нет обновления';
  function updateTracks(){
    const active=new Set();
    for(const k of ['air','river']){
      const air=k==='air',d=reports[k];
      const list=$('#'+k+'List');
      list.replaceChildren();
      const status=$('#'+k+'Status'),stamp=$('#'+k+'Time');
      if(!d){
        if(failed[k]){status.textContent=tr('Источник временно недоступен'); stamp.textContent=tr('Повторим запрос')}
        continue;
      }
      const rows=d.rows.filter(v=>fresh(v.t,feeds[k].ttl));
      status.textContent=rows.length?(isEnglish()?'On map · ':'На карте · ')+rows.length:(air?tr('Нет свежих позиций над городом'):tr('Нет свежих сигналов за 15 минут'));
      stamp.textContent=(isEnglish()?(air?'Snapshot ':'Checked '):(air?'Снимок ':'Запрос '))+clock(d.t)+(failed[k]?stale():'');
      if(!air)$('#credits').textContent=[...new Set(rows.map(v=>v.source))].join(' · ');
      for(const v of rows){
        active.add(v.id);
        const b=document.createElement('button');b.className='move';
        b.textContent=trackName(v)+' · '+clock(v.t)+'  ↗';b.onclick=()=>focus(v);list.append(b);
        let tag=marks.get(v.id)?.tag;
        if(!tag){tag=document.createElement('button');tag.className=air?'plane':'ship';$('#tracks').append(tag)}
        tag.textContent=trackName(v);tag.onclick=()=>focus(v);tag.title=(isEnglish()?'Position at ':'Позиция в ')+clock(v.t);
        marks.set(v.id,{tag,v,x:toX(v.lon),z:toZ(v.lat)});
      }
    }
    for(const [id,m] of marks)if(!active.has(id)){m.tag.remove();marks.delete(id)}
  }
  function update(){
    const t=Date.now();
    for(const [k,d] of Object.entries(reports))if(!fresh(d.t,feeds[k].ttl,t)){delete reports[k];failed[k]=true}
    const w=reports.weather;
    $('#pulse time').textContent=clock(t);
    $('#pulse span').textContent=w?temp(w.tempC)+(innerWidth>530?' · '+tr(w.text):''):tr('Погода и транспорт');
    $('#pulse em').hidden=!w;
    pulse.classList.toggle('online',!!w&&!failed.weather);
    $('#conditions').textContent=w?temp(w.tempC)+' · '+tr(w.text):tr('Погода');
    $('#wind').textContent=w?(isEnglish()?
      'Wind '+w.windMps.toFixed(1)+' m/s · Cloud cover '+Math.round(w.cloud*100)+'%':
      'Ветер '+w.windMps.toFixed(1).replace('.',',')+' м/с · Облачность '+Math.round(w.cloud*100)+'%'):failed.weather?tr('Нет свежих данных'):'';
    $('#metTime').textContent=w?clock(w.t)+(failed.weather?stale():''):failed.weather?tr('Повторим запрос'):tr('Загрузка…');
    if(mode==='now')sun();
    updateTracks();
  }
  en.onFrame.push(dt=>{
    weather.update(dt,mode==='now'?reports.weather||{}:{});
    for(const {tag,v,x,z} of marks.values()){
      const air=v.model==='narrow',g=en.city.height(x,z);
      const h=air?Math.max(g+4,v.alt<250?v.alt:250+(v.alt-250)*.22):g+.2;
      point.set(x,h,z).project(en.rig.cam);
      tag.hidden=point.z>1||point.z<0||Math.abs(point.x)>.95||Math.abs(point.y)>.96;
      if(tag.hidden)continue;
      tag.style.left=((point.x+1)*50)+'%';tag.style.top=((1-point.y)*50)+'%';
      if(!batch.has(v.model))batch.set(v.model,new Batch(MODELS[v.model].geo,false,group,obj=>en.casters.push(obj)));
      const scale=Math.min(3,Math.max(1,en.mpp*.63));
      mat.makeRotationY(-(v.heading||0)*Math.PI/180).scale(point.setScalar(scale)).setPosition(x,h,z);
      batch.get(v.model).add(mat,color.set(air?'#ffcd72':'#55e4d7'),.4,0);
    }
    for(const b of batch.values())b.flush();
  });
  update();
  setInterval(()=>{if(!document.hidden)update()},15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
  for(const k of Object.keys(feeds))subscribe(k,d=>{failed[k]=!d;if(d)reports[k]=d;update()});
  return {hide,select,refresh:update};
}
