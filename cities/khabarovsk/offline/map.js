import {landmarks,sites} from '../landmarks/index.js';
import { riverMotion } from '../motion/river.js';
import { motion } from "../motion/motion.js";
import { Engine } from '../../../web/src/engine/engine.ts';
import { U } from '../../../web/src/engine/env.ts';
import { applySky, phenology } from '../../../web/src/engine/sky.ts';
import { Labels } from '../../../web/src/ui/labels.ts';
import { Tours } from '../../../web/src/live/tours.ts';
import { CITY } from '../../../shared/city.ts';
import { toLat, toLon } from '../../../shared/geo.ts';
import { localFetch } from './reader.js';
import guide from '../tours.json';

const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 700px)');
const home = () => mobile.matches ? CITY.view.openPhone : CITY.view.open;
const boot = $('#boot'), canvas = $('#city');
const views = new Map(CITY.places);
const route = guide.tours[0];
function error(message) {
  boot.hidden = false;
  $('#boot p').textContent = message;
}
async function start() {
  const en = new Engine(canvas, true);
  en.setQuality('auto');
  en.rig.snap(home());
  await en.city.init(() => {});
  en.city.sea.visible = false;
  const pickLandmark=landmarks(en);
  const river=riverMotion(en);
  const labels = new Labels(en);
  $('.shade').after(labels.el);
  // Hide labels whose text would run past a screen edge.
  const edge = new IntersectionObserver(items => {
    for (const i of items) i.target.classList.toggle('cut',i.intersectionRatio < .99);
  }, {rootMargin:'-8px', threshold:[.99]});
  new MutationObserver(changes => {
    for (const m of changes) {
      m.removedNodes.forEach(n => edge.unobserve(n));
      m.addedNodes.forEach(n => edge.observe(n));
    }
  }).observe(labels.el,{childList:true});
  const tours = new Tours(en.scene,(x,z) => en.city.height(x,z));
  tours.tours = guide.tours;
  const places = await (await localFetch('/city/places.json')).json();
  const data = CITY.places.map(([n,p])=>({n, ...p}));
  const marks = CITY.labels.water.map(([n,x,z,hi]) => ({n,x,z,hi,lo:.65,cls:'water',rank:1}));
  for (const p of data.slice(1,-1)) {
    const site=sites.find(a=>a.name===p.n);
    marks.push({...p,rank:2,cls:'mark',lo:site ? .4 : .33,hi:8,pad:site?site.lift*2+10:18});
  }
  for (const p of [...places.places,...places.poi]) {
    const {n,x,y,k} = p;
    if (!n || !Number.isFinite(x+y)) continue;
    data.push({n,x,z:-y});
    if (['suburb','town','village','island','neighbourhood'].includes(k))
      marks.push({n,x,z:-y,rank:13,cls:'hood',lo:1.9,hi:17});
  }
  for (const [n,x,y] of places.streets) {
    data.push({n,x,z:-y});
    if (n.length < 36) marks.push({n,x,z:-y,cls:'st',lo:0,hi:.68,rank:30});
  }
  labels.set(marks);
  // Fixed summer and winter scenes. These are lighting presets, not observations.
  function light(mode) {
    river.season(mode);
    const winter=mode==='ice';
    const hour = {day:16.5,sunset:19.8,night:22,ice:13.5}[mode];
    const t = Date.UTC(2026,winter?0:7,15,0,Math.round((hour - 10)*60));
    const s = applySky(t,{cloud:.12,windMps:3,visibilityM:26000},{...phenology(t),snow:winter?.79:0,wet:0});
    en.night=s.night; en.soft=winter||mode==='day'?0:.75;
    en.exposure = {day:1.22,sunset:1.6,night:1.9,ice:1.05}[mode];
    en.sDirty = true;
    U.uHour.value=hour;
    for(const b of document.querySelectorAll('[data-sun]'))
      b.setAttribute('aria-pressed',String(b.dataset.sun===mode));
  }
  light('day');
  document.querySelectorAll('[data-sun]').forEach(b=>b.onclick=()=>light(b.dataset.sun));

  function go(p,watch=false) {
    if(!watch)river.stop();
    const name=CITY.places.find(([,pose])=>pose===p)?.[0];
    const width=sites.find(a=>a.name===name)?.width;
    if(width)p={...p,dist:Math.max(p.dist,width/(.35*en.rig.cam.aspect))};
    if(reduced.matches) en.rig.snap(p);
    else en.rig.flyTo(p);
  }
  const panel=$('aside'), input=$('input'), list=$('#results');
  let at=-1;
  let live;
  function close() {
    live?.hide();
    $('#riverPanel').hidden=$('#motion').hidden=true;
    $('#amur').setAttribute('aria-expanded','false');
    $('#move').setAttribute('aria-expanded','false');
    at=-1; tours.start(null); panel.hidden=true;
    $('#lookup').hidden=$('nav').hidden=$('#source').hidden=true;
    $('#story').textContent='';
    $('#tour').lastChild.textContent='Экскурсия';
  }
  function show(k,n,t) {
    $('#kind').textContent=k; $('#name').textContent=n; $('#story').textContent=t;
    panel.hidden=false; panel.scrollTop=0;
  }
  function stop(i) {
    if (i<0 || i>=route.stops.length) {close();return;}
    if(!tours.current) tours.start(route.id);
    at=i; const s=route.stops[i];
    show('Маршрут  /  '+(i+1)+' из '+route.stops.length,s.n,s.t);
    $('nav').hidden=$('#source').hidden=false;
    $('#source').href=s.u;
    $('#back').disabled=!i;
    $('#next').textContent=i===route.stops.length-1?'Завершить':'Далее →';
    $('#tour').lastChild.textContent='Завершить';
    go(views.get(s.n));
  }
  $('#back').onclick=()=>stop(at-1);
  $('#next').onclick=()=>stop(at+1);
  $('#tour').onclick=()=>{const was=at>=0;close();if(!was)stop(0);};
  $('aside .close').onclick=close;
  $('#info').onclick=()=>$('dialog').showModal();
  $('dialog .close').onclick=()=>$('dialog').close();
  $('#home').onclick=()=>{close();go(home());};
  $('#north').onclick=()=>go({az:0,tilt:70});
  $('#plus').onclick=()=>go({dist:Math.max(220,en.rig.goal.dist/1.6)});
  $('#minus').onclick=()=>go({dist:Math.min(90000,en.rig.goal.dist*1.6)});
  const norm = s=>s.toLowerCase().replace(/[ёë]/g,'е').replace(/[«»]/g,'').trim();
  function filter() {
    const q=norm(input.value), seen=new Set();
    list.replaceChildren(); list.scrollTop=0;
    for(const p of data) {
      const key=norm(p.n);
      if(!key.includes(q) || seen.has(key))continue;
      seen.add(key);
      const b=document.createElement('button'), num=document.createElement('em');
      num.textContent=String(seen.size).padStart(2,'0');
      b.append(num,p.n);
      b.onclick=()=>{close();go(views.get(p.n)??{x:p.x,z:p.z,az:25,tilt:43,dist:950});};
      list.append(b);
      if(seen.size>=(q?30:views.size))break;
    }
    if(!seen.size)list.textContent='Совпадений нет. Попробуйте часть названия.';
  }
  $('#search').onclick=()=>{
    const opened=!$('#lookup').hidden;
    close();if(opened)return;
    show('Хабаровск','Места','');$('#lookup').hidden=false;
    input.value='';filter();if(!mobile.matches)input.focus();
  };
  input.oninput=filter;
  input.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click();};
  addEventListener('keydown',e=>{
    if($('dialog').open)return;
    if(e.key==='Escape'){if(panel.hidden&&!$('#riverBadge').hidden)$('#riverBadge').click();else close();}
    if(e.target===input)return;
    if(e.key==='Home')$('#home').click();
    if(e.key==='/'){e.preventDefault();$('#search').click();}
  });
  let origin;
  canvas.addEventListener('pointerdown',e=>{origin=[e.clientX,e.clientY];});
  canvas.addEventListener('click',e=>{
    if(!origin || Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>5 || at>=0)return;
    const ray=en.rig.ray(e.clientX,e.clientY),b=en.city.pick(ray),landmark=pickLandmark(ray);
    close();
    const sameSite=b&&landmark&&Math.hypot(b.x-landmark.x,b.z-landmark.z)<12;
    if(landmark&&(!b||sameSite||landmark.distance<=ray.origin.distanceTo(b.point)+1)){
      show('Архитектура · Стилизованная модель',landmark.name,landmark.note);return;
    }
    if(!b||sites.some(a=>Math.hypot(b.x-a.x,b.z-a.z)<9))return;
    show('Здание',b.name||'Здание без названия','Высота в модели около '+Math.round(b.top-b.base)+' м. Координаты '+toLat(b.z).toFixed(5)+', '+toLon(b.x).toFixed(5)+'.');
  });
  canvas.addEventListener('webglcontextlost',()=>error('Браузер освободил видеопамять. Закройте лишние вкладки и обновите страницу.'));
  const {gx0,gn0,gw,gh,cell} = en.city.meta;
  // Keep the focus inside the actual tile grid when dragging or zooming out.
  en.onFrame.push(()=>{
    const p = en.rig.goal;
    p.x = Math.min(gx0+cell*(gw-1)-500,Math.max(gx0+500,p.x));
    p.z = Math.min(-gn0-500,Math.max(-gn0-cell*(gh-1)+500,p.z));
    p.dist = Math.min(90000,p.dist);
    labels.update();
    $('#north svg').style.transform='rotate('+(-en.rig.pose.az)+'deg)';
    if(!boot.hidden && (en.city.loadedOnce || (en.city.frame>15 && en.city.stats().tiles>30)))boot.hidden=true;
  });
  if (__PAGES__) {
    const { attach } = await import('../pages/live.js');
    live=attach({en,close,go,show,light,reduced,river});
  }
  const sim=motion(en,river);
  const badge=$('#riverBadge'), label=badge.querySelector('span');
  const selectMode=m=>live?live.select(m):light(m);
  let previous=__PAGES__?'now':'day',lastLabel='';
  function setBoats(on){
    river.state.boats=on;
    if(!on)river.stop();
    $('#boats').setAttribute('aria-pressed',String(on));
  }
  $('#boats').onclick=()=>setBoats(!river.state.boats);
  $('#amur').onclick=()=>{
    const opened=!$('#riverPanel').hidden;
    close();if(opened)return;
    show('Симуляция','Амур',river.ice>0?
      'Лёд показан по календарю. Выберите судно, чтобы перейти в летний день и плыть вместе с ним.':
      'Выберите судно, чтобы камера следовала за ним. Маршруты условные. Перетащите карту для выхода.');
    $('#boats').hidden=river.ice>0;
    $('#riverPanel').hidden=false;
    $('#amur').setAttribute('aria-expanded','true');
  };
  for(const b of document.querySelectorAll('[data-river]'))b.onclick=()=>{
    const name=b.dataset.river,mode=river.mode;
    close();
    if(mode!=='ice')previous=mode;
    if(name==='ice')selectMode('ice');
    else{
      if(river.ice>0)selectMode('day');
      setBoats(true);
    }
    go(river.view(name),true);
  };
  badge.onclick=()=>{
    river.stop();
    if(river.mode==='ice')selectMode(previous);
  };
  en.onFrame.push(()=>{
    const name=river.watching;
    const caption=name==='ferry'?'Речной трамвайчик':name==='barge'?'Буксир с баржей':river.mode==='ice'?'Ледостав':'';
    if(caption===lastLabel)return;
    lastLabel=caption;
    badge.hidden=!caption;
    label.textContent=caption+' · Модель';
    badge.setAttribute('aria-label',caption+' — завершить просмотр');
  });
  $('#move').onclick=()=>{
    const opened=!$('#motion').hidden;
    close();if(opened)return;
    show('Симуляция','Движение','Плотность потока зависит от времени суток. Машины и поезда движутся по модели без данных о пробках и расписании.');
    $('#motion').hidden=false;
    $('#move').setAttribute('aria-expanded','true');
  };
  function toggle(key,on){
    sim.state[key]=on;
    document.querySelector('[data-layer="'+key+'"]').setAttribute('aria-pressed',String(on));
  }
  for(const b of document.querySelectorAll('[data-layer]'))
    b.onclick=()=>toggle(b.dataset.layer,!sim.state[b.dataset.layer]);
  for(const b of document.querySelectorAll('[data-view]'))
    b.onclick=()=>{
      const name=b.dataset.view;
      toggle(name==='street'?'cars':'trains',true);
      close();go(sim.view(name));
    };
  en.start();
  setTimeout(()=>{if(!boot.hidden && en.city.stats().tiles===0)error(web ? 'Медленное соединение. Загружаем кварталы…' : 'Не удалось открыть карту. Скачайте файл целиком и запустите в Chrome или Edge с WebGL 2.');},25000);
}
const web = location.protocol !== 'file:';
start().catch(e=>{console.error(e);error(web ? 'Не удалось открыть карту. Проверьте соединение и поддержку WebGL 2, затем обновите страницу.' : 'Карта не загрузилась. Откройте скачанный файл в современном браузере с поддержкой WebGL 2.');});
