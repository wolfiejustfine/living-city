import {walks} from '../people/index.js';
import {illuminate,tuneSky} from '../lighting/index.js';
import {bindLanguage,isEnglish,t,place} from '../i18n/ui.js';
import {indexPlace,lookup} from '../i18n/places.js';
import {stops,notes} from '../i18n/guide.js';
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
bindLanguage();
function error(message) {
  boot.hidden = false;
  $('#retry').hidden=false;
  $('#boot p').textContent = t(message);
}
async function start() {
  const en = new Engine(canvas, true);
  en.setQuality('auto');
  if(__PAGES__)en.city.onTilePlan=localFetch.plan;
  en.rig.minDist=42;
  en.rig.snap(home());
  boot.dataset.phase='terrain';
  $('#boot p').textContent=t('Загружаем рельеф…');
  await en.city.init(() => {});
  boot.dataset.phase='blocks';
  $('#boot p').textContent=t('Собираем кварталы…');
  en.city.sea.visible = false;
  illuminate(en);
  const river=riverMotion(en);
  const pickLandmark=landmarks(en,river);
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
  // Index the short list immediately. Streets and POIs are only needed on search.
  const featured=data.slice(0,views.size).map(indexPlace);
  let index;
  function translateLabels(){
    labels.set(marks.map(p=>({...p,n:place(p.n)})));
  }
  translateLabels();
  // Fixed summer and winter scenes. These are lighting presets, not observations.
  function light(mode) {
    river.season(mode);
    const winter=mode==='ice';
    const hour = {day:10.15,sunset:19.98,night:22,ice:13.5}[mode];
    const t = Date.UTC(2026,winter?0:7,15,0,Math.round((hour - 10)*60));
    const s = applySky(t,{cloud:.12,windMps:3,visibilityM:26000},{...phenology(t),snow:winter?.79:0,wet:0});
    tuneSky(s,.12);
    en.night=s.night; en.soft=winter||mode==='day'?0:.75;
    en.exposure = {day:.94,sunset:1.34,night:2.06,ice:.94}[mode];
    en.sDirty = true;
    U.uHour.value=hour;
    for(const b of document.querySelectorAll('[data-sun]'))
      b.setAttribute('aria-pressed',String(b.dataset.sun===mode));
  }
  light('day');
  document.querySelectorAll('[data-sun]').forEach(b=>b.onclick=()=>light(b.dataset.sun));

  function framed(p){
    const name=CITY.places.find(([,pose])=>pose===p)?.[0];
    const site=sites.find(a=>a.name===name);
    if(!site)return p;
    const aspect=en.rig.cam.aspect;
    const width=at>=0&&aspect>=1 ? .196 : .32;
    const dist=Math.max(site.close??p.dist,site.width/(width*aspect));
    if(at<0||!tourSpace)return {...p,dist};
    // Fit tall subjects in the area left between the toolbar and the story.
    const height=site.lift*2.15+site.width*.53*Math.sin(p.tilt*Math.PI/180);
    const vertical=2*Math.tan(en.rig.cam.fov*Math.PI/360);
    return {...p,dist:Math.max(dist,height/(vertical*tourSpace))};
  }
  function go(p,watch=false) {
    if(watch!=='people')sim.crowd.stop();
    if(watch!==true)river.stop();
    p=framed(p);
    if(reduced.matches) en.rig.snap(p);
    else en.rig.flyTo(p);
  }
  const panel=$('aside'), input=$('input'), list=$('#results');
  let at=-1,card,tourSpace=0;
  let live;
  // Reserve room for the story panel without moving the geographic target.
  function frameTour(){
    const cam=en.rig.cam,w=canvas.clientWidth,h=canvas.clientHeight;
    tourSpace=0;
    if(at<0||!w||!h){cam.clearViewOffset();return;}
    const portrait=w<=700&&h>w;
    if(portrait){
      const top=Math.max($('#languages').getBoundingClientRect().bottom,$('#pulse')?.getBoundingClientRect().bottom||0);
      const bottom=panel.getBoundingClientRect().top;
      tourSpace=Math.max(.16,(bottom-top-28)/h);
      cam.setViewOffset(w,h,0,(h-top-bottom)/2,w,h);
    }else cam.setViewOffset(w,h,-Math.min(192,w*.26),0,w,h);
  }
  addEventListener('resize',()=>{if(at>=0)frameTour();});
  const jump=$('#jump');
  function stopList(){
    jump.replaceChildren(...route.stops.map((s,i)=>new Option((i+1)+'. '+place(s.n),String(i))));
    jump.selectedIndex=at;
  }
  stopList();
  jump.onchange=()=>stop(jump.selectedIndex);
  jump.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation();};
  function tourURL(){
    if(!/^https?:$/.test(location.protocol))return;
    const url=new URL(location.href),query=url.searchParams;
    if(at<0){
      for(const k of ['tour','stop','light'])query.delete(k);
    }else{
      query.delete('view');query.delete('walk');
      query.set('tour',route.id);
      query.set('stop',String(at+1));
      query.set('light',river.mode);
    }
    history.replaceState(history.state,'',url);
  }
  function close() {
    live?.hide();
    $('#riverPanel').hidden=$('#motion').hidden=true;
    $('#amur').setAttribute('aria-expanded','false');
    $('#move').setAttribute('aria-expanded','false');
    const leavingTour=at>=0;
    card=null;at=-1;frameTour();tours.start(null); panel.hidden=true;
    if(leavingTour)tourURL();
    $('#lookup').hidden=$('nav').hidden=$('#source').hidden=true;
    $('#story').textContent='';$('#progress').hidden=true;
    $('#tour').lastChild.textContent=t('Экскурсия');
  }
  function paintCard(){
    const [kind,name,story]=card();
    $('#kind').textContent=kind; $('#name').textContent=name; $('#story').textContent=story;
  }
  function show(content){
    card=content;paintCard();
    panel.hidden=false;panel.scrollTop=0;
  }
  function tourButtons(){
    const active=at>=0;
    $('#tour').lastChild.textContent=t(active?'Завершить':'Экскурсия');
    $('#next').textContent=t(at===route.stops.length-1?'Завершить':'Далее →');
  }
  function stop(i) {
    if (i<0 || i>=route.stops.length) {close();return;}
    if(!tours.current) tours.start(route.id);
    at=i;const s=route.stops[i];
    jump.selectedIndex=i;
    $('#story').scrollTop=0;
    tourURL();
    show(()=>[isEnglish()?`Tour  /  ${i+1} of ${route.stops.length}`:`Маршрут  /  ${i+1} из ${route.stops.length}`,
      place(s.n),isEnglish()?stops[s.n]:s.t]);
    $('nav').hidden=$('#source').hidden=false;
    $('#progress').hidden=false;
    $('#progress').style.setProperty('--done',100*(i+1)/route.stops.length+'%');
    $('#source').href=s.u;
    $('#back').disabled=!i;
    tourButtons();
    frameTour();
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
  $('#plus').onclick=()=>go({dist:Math.max(en.rig.minDist,en.rig.goal.dist/1.6)});
  $('#minus').onclick=()=>go({dist:Math.min(90000,en.rig.goal.dist*1.6)});
  function filter() {
    const rows=input.value.trim()?lookup(index??=data.map(indexPlace),input.value,30):featured;
    list.replaceChildren();list.scrollTop=0;
    rows.forEach((p,i)=>{
      const b=document.createElement('button'),num=document.createElement('em');
      num.textContent=String(i+1).padStart(2,'0');
      b.append(num,isEnglish()?p.en:p.n);
      b.title=isEnglish()?p.n:p.en;
      b.onclick=()=>{close();go(views.get(p.n)??{x:p.x,z:p.z,az:25,tilt:43,dist:950});};
      list.append(b);
    });
    if(!rows.length)list.textContent=t('Совпадений нет. Попробуйте часть названия.');
  }
  $('#search').onclick=()=>{
    const opened=!$('#lookup').hidden;
    close();if(opened)return;
    show(()=>[t('Хабаровск'),t('Места'),'']);$('#lookup').hidden=false;
    input.value='';filter();if(!mobile.matches)input.focus();
  };
  input.oninput=filter;
  input.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click();};
  addEventListener('keydown',e=>{
    if($('dialog').open)return;
    if(e.key==='Escape'){if(panel.hidden&&!$('#riverBadge').hidden)$('#riverBadge').click();else close();}
    if(e.target===input||e.target===jump)return;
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
      show(()=>[t('Архитектура · Стилизованная модель'),place(landmark.name),isEnglish()?notes[landmark.name]:landmark.note]);return;
    }
    if(!b||sites.some(a=>!a.overlay&&Math.hypot(b.x-a.x,b.z-a.z)<9))return;
    const height=Math.round(b.top-b.base),coords=toLat(b.z).toFixed(5)+', '+toLon(b.x).toFixed(5);
    show(()=>[t('Здание'),b.name?place(b.name):t('Здание без названия'),isEnglish()?
      `Estimated model height: ${height} m. Coordinates: ${coords}.`:
      `Высота в модели около ${height} м. Координаты ${coords}.`]);
  });
  canvas.addEventListener('webglcontextlost',()=>error('Браузер освободил видеопамять. Закройте лишние вкладки и обновите страницу.'));
  const {gx0,gn0,gw,gh,cell} = en.city.meta;
  const north=$('#north svg');
  let northAngle;
  // Keep the focus inside the actual tile grid when dragging or zooming out.
  en.onFrame.push(()=>{
    const p = en.rig.goal;
    p.x = Math.min(gx0+cell*(gw-1)-500,Math.max(gx0+500,p.x));
    p.z = Math.min(-gn0-500,Math.max(-gn0-cell*(gh-1)+500,p.z));
    p.dist = Math.min(90000,p.dist);
    const pose=en.rig.pose;
    const hideLabels=at>=0||(pose.dist<2100&&sites.some(a=>
      (a.x-pose.x)**2+(a.z-pose.z)**2<Math.max(28,a.width*.42)**2));
    if(labels.el.hidden!==hideLabels)labels.el.hidden=hideLabels;
    if(!hideLabels)labels.update();
    const angle=Math.round(-en.rig.pose.az*10);
    if(angle!==northAngle){northAngle=angle;north.style.transform='rotate('+angle/10+'deg)';}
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
    show(()=>[t('Симуляция'),t('Амур'),t(river.ice>0?
      'Лёд показан по календарю. Выберите судно, чтобы перейти в летний день и плыть вместе с ним.':
      'Выберите судно, чтобы камера следовала за ним. Маршруты условные. Перетащите карту для выхода.')]);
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
    if(sim.crowd.watching){sim.crowd.stop();return;}
    river.stop();
    if(river.mode==='ice')selectMode(previous);
  };
  en.onFrame.push(()=>{
    const name=river.watching;
    const caption=t(sim.crowd.watching||(name==='ferry'?'Речной трамвайчик':name==='barge'?'Буксир с баржей':river.mode==='ice'?'Ледостав':''));
    if(caption===lastLabel)return;
    lastLabel=caption;
    badge.hidden=!caption;
    label.textContent=caption+' · '+t('Модель');
    badge.setAttribute('aria-label',caption+(isEnglish()?' — stop viewing':' — завершить просмотр'));
  });
  $('#move').onclick=()=>{
    const opened=!$('#motion').hidden;
    close();if(opened)return;
    show(()=>[t('Симуляция'),t('Движение'),t('Движение смоделировано с учётом времени суток. Выберите прогулку или поездку. Чтобы выйти, сдвиньте карту.')]);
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
      if(Object.hasOwn(walks,name)){
        toggle(walks[name].bike?'bikes':'walkers',true);
        close();go(sim.crowd.view(name),'people');return;
      }
      toggle(name==='street'?'cars':'trains',true);
      close();go(sim.view(name));
    };
  addEventListener('citylanguage',()=>{
    translateLabels();
    stopList();
    if(card)paintCard();
    if(!$('#lookup').hidden)filter();
    tourButtons();
    if(at>=0)frameTour();
    live?.refresh();
  });
  for(const button of document.querySelectorAll('[data-sun]')){
    button.addEventListener('click',()=>{if(at>=0)tourURL();});
  }
  // Share an explicit daytime preview. Ordinary links retain the local-time view.
  const params=new URL(location.href).searchParams;
  const walk=params.get('walk');
  const scene=sites.find(a=>a.id&&a.id===params.get('view'));
  if(Object.hasOwn(walks,walk)){
    selectMode('day');
    en.rig.snap(sim.crowd.view(walk));
  }else if(scene||params.get('tour')==='amur'){
    const mode=params.get('light');
    selectMode(['sunset','night','day','ice'].includes(mode)||(__PAGES__&&mode==='now')?mode:'day');
    if(scene)en.rig.snap(framed(views.get(scene.name)));
    else {
      const n=Number(params.get('stop'));
      stop(Number.isInteger(n)&&n>=1&&n<=route.stops.length?n-1:0);
      en.rig.snap(framed(views.get(route.stops[at].n)));
    }
  }
  en.start();
  setTimeout(()=>{if(!boot.hidden && en.city.stats().tiles===0)error(web ? 'Медленное соединение. Загружаем кварталы…' : 'Не удалось открыть карту. Скачайте файл целиком и запустите в Chrome или Edge с WebGL 2.');},25000);
}
const web = location.protocol !== 'file:';
start().catch(e=>{console.error(e);error(web ? 'Не удалось открыть карту. Проверьте соединение и поддержку WebGL 2, затем обновите страницу.' : 'Карта не загрузилась. Откройте скачанный файл в современном браузере с поддержкой WebGL 2.');});
