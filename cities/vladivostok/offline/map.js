import {guidePlayer} from '../tour/guide.js';
import {movingPanel} from '../motion/panel.js';
import {Matrix4} from 'three';
import {Engine} from '../../../web/src/engine/engine.ts';

import {lighting} from '../lighting/index.js';
import {Labels} from '../../../web/src/ui/labels.ts';
import {toLat,toLon} from '../../../shared/geo.ts';
import {CITY} from '../../../shared/city.ts';
import {localFetch} from './reader.js';
import {indexPlace,lookup} from '../i18n/places.js';
import {en,tr,place,localize,language,t} from '../i18n/ui.js';
import {bridges} from '../bridges.js';
import {sites,landmarks} from '../landmarks/index.js';
import guide from '../tours.json';
const $=s=>document.querySelector(s), boot=$('#boot'), canvas=$('canvas'), panel=$('aside'),input=$('input');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:610px)');
const route=guide.tours[0],items=route.stops,views=[...items,...guide.landmarks];
const design=new Map(sites.map(a=>[views.find(v=>v.id===a.id).n,a]));
const archButton=$('#architecture');
let phase='terrain';
function status(key,fail=false){
 phase=key; boot.hidden=false;
 $('#boot p').textContent=t(phase);
 $('#retry').textContent=t('retry');$('#retry').hidden=!fail;
}
localize();status('terrain');
async function start(){
 const engine=new Engine(canvas,true),rig=engine.rig,city=engine.city;
 engine.setQuality('auto');
 if(__PAGES__)city.onTilePlan=localFetch.plan;
 rig.minDist=33;
 const home=()=>mobile.matches?CITY.view.openPhone:CITY.view.open;
 rig.snap(home());
 await city.init(()=>{});status('blocks');
 const lights=lighting(engine,reduced);
 const pickBridge=bridges(engine),pickSite=landmarks(engine);
 const labels=new Labels(engine); $('.shade').after(labels.el);
 const edge=new IntersectionObserver(rows=>{for(const r of rows)r.target.classList.toggle('cut',r.intersectionRatio<.98)},{rootMargin:'-8px',threshold:[.98]});
 new MutationObserver(rows=>rows.forEach(r=>{r.addedNodes.forEach(n=>edge.observe(n));r.removedNodes.forEach(n=>edge.unobserve(n))})).observe(labels.el,{childList:true});
 const raw=await (await localFetch('/city/places.json')).json();
 const data=CITY.places.map(([n,p],i)=>({n,...p,i})),featured=data.map(indexPlace);
 const marks=CITY.labels.water.map(([n,x,z,hi])=>({n,x,z,hi,lo:.58,rank:1,cls:'water'}));
 for(const p of data.slice(0,-1))if(!marks.some(m=>m.n===p.n))marks.push({...p,rank:2,cls:'mark',lo:.45,hi:6,pad:p.n.endsWith('мост')?236:26});
 const inside=(x,y)=>Math.abs(x)<9950&&Math.abs(y)<9950;
 for(const {n,k,x,y} of [...raw.places,...raw.poi]){
   if(!n||!inside(x,y))continue;
   data.push({n,x,z:-y});
   if(['island','suburb','neighbourhood','village'].includes(k))marks.push({n,x,z:-y,rank:9,cls:'hood',lo:2,hi:16});
 }
 for(const [n,x,y] of raw.streets)if(n&&inside(x,y)){
   data.push({n,x,z:-y});
   if(n.length<36)marks.push({n,x,z:-y,rank:18,cls:'st',lo:0,hi:.64});
 }
 let index,mode='',at=-1,detail=null;
 const query=new URL(location.href).searchParams;
 const movement=movingPanel(engine,lights,reduced,value=>{
  mode=value?'motion':'';at=-1;detail=null;panel.scrollTop=0;render();
 },go,sync);
 const sim=movement.sim;
 const {player,refresh}=guidePlayer(engine,reduced,
  ()=>({active:mode==='tour',index:at,count:items.length}),i=>showSite(items[i],true));
 function target(){return framed(CITY.places.findIndex(([n])=>n===detail.n))}
 function refit(){
  frame();
  if(mode==='tour'&&!player.detached){
    player.finishLeg();rig.snap(target());refresh();
  }else if(mode==='view')rig.snap(target());
 }
 $('#motion').onclick=()=>{
  player.stop();
  if(mode==='motion'){close();return}
  mode='motion';panel.scrollTop=0;render();sync();
 };
 function sync(){
   try{
     const u=new URL(location.href);
     u.searchParams.set('lang',document.documentElement.lang);
     for(const k of ['view','tour','stop','ride'])u.searchParams.delete(k);
     if(mode==='tour'){u.searchParams.set('tour',route.id);u.searchParams.set('stop',at+1)}
     if(mode==='view')u.searchParams.set('view',detail.id);
     if(sim.active)u.searchParams.set('ride',sim.active);
     history.replaceState(null,'',u);
   }catch{}
 }
 function toolsWidth(){
   if(panel.hidden||!['view','tour'].includes(mode))return 0;
   const box=$('#controls').getBoundingClientRect();
   return box.width?innerWidth-box.left:0;
 }
 function frame(){
   const cam=rig.cam,w=canvas.clientWidth,h=canvas.clientHeight;
   if(!['tour','view'].includes(mode)||!w||!h){cam.clearViewOffset();return}
   const r=panel.getBoundingClientRect();
   if(w<=610&&h>w)cam.setViewOffset(w,h,0,(h-r.top-topSpace())/2,w,h);
   else cam.setViewOffset(w,h,(toolsWidth()-r.right)/2,0,w,h);
 }
 function topSpace(){return Math.max(64,$('#skystrip').getBoundingClientRect().bottom+4)}
 new ResizeObserver(frame).observe(panel);addEventListener('resize',refit);
 function go(p,instant=false){if(instant||reduced.matches)rig.snap(p);else rig.flyTo(p)}
 function filter(){
   const list=$('#results'),rows=input.value.trim()?lookup(index??=data.map(indexPlace),input.value,35):archButton.getAttribute('aria-pressed')==='true'?featured.filter(p=>design.has(p.n)):featured;
   list.replaceChildren();list.scrollTop=0;
   rows.forEach((p,i)=>{
     const b=document.createElement('button'),em=document.createElement('em');em.textContent=String(i+1).padStart(2,'0');
     b.append(em,en()?p.en:p.n);b.title=en()?p.n:p.en;
     b.onclick=()=>{
       const s=views.find(a=>a.n===p.n);
       if(s)showSite(s,false);
       else{close();go(p.i===undefined?{x:p.x,z:p.z,az:20,tilt:44,dist:1250}:framed(p.i))}
     };list.append(b)
   });
   if(!rows.length)list.textContent=t('empty');
 }
 function framed(i){
   const p=CITY.places[i][1],portrait=mobile.matches&&innerHeight>innerWidth;
   const width=innerWidth-(mode==='tour'||mode==='view'?(!portrait?panel.getBoundingClientRect().right:0):0);
   const site=design.get(CITY.places[i][0]);
   if(site){
     const space=portrait?width:width-toolsWidth();
     const fitWidth=site.span*1.14*innerHeight/(.352*Math.max(140,space));
     const fitHeight=portrait?({arch:22,station:47,s56:31,stage:101,terminal:61})[site.id]*innerHeight/(.352*Math.max(135,panel.getBoundingClientRect().top-topSpace())):0;
     return {...p,dist:Math.max(p.dist,fitWidth,fitHeight)};
   }
   const bridge=['Золотой мост','Русский мост'].includes(CITY.places[i][0]);
   const fit=innerHeight/Math.max(175,width-toolsWidth());
   const scale=bridge?Math.max(1,1.05*fit):Math.max(1,.73*fit);
   return {...p,dist:p.dist*Math.min(3.1,scale)};
 }
 function render(){
   const tour=mode==='tour',search=mode==='search';
   $('#stops').hidden=!tour;$('#lookup').hidden=!search;$('nav').hidden=!tour;panel.hidden=!mode;
   $('#tour span').textContent=t(tour?'end':'tour');
   $('#tour').setAttribute('aria-pressed',tour);
   $('#search').setAttribute('aria-pressed',search);
   $('#simulation').hidden=mode!=='motion';
   $('#motion').setAttribute('aria-pressed',mode==='motion');
   let kind='',name='',story='';
   if(mode==='motion'){kind=t('sim');name=t('motion');story=t('hint')}
   if(search){kind=t('city');name=t('places');filter()}
   if(tour||mode==='view'){
     kind=tour?t('route')+'  ·  '+(at+1)+' / '+items.length:design.has(detail.n)?t('approx'):t('view');
     name=place(detail.n);story=tr(detail.t,detail.en);
     if(tour){
       refresh();
       $('#stops').replaceChildren(...items.map((s,i)=>new Option((i+1)+'. '+place(s.n),String(i))));
       $('#stops').selectedIndex=at;$('#back').disabled=at===0;
       $('#next').textContent=t(at===items.length-1?'end':'next');
     }
   }
   if(mode==='building'){
     kind=t('building');name=detail.name?place(detail.name):t('unnamed');
     const h=Math.round(detail.top-detail.base),ll=toLat(detail.z).toFixed(5)+', '+toLon(detail.x).toFixed(5);
     story=tr('Высота в модели около '+h+' м.','Estimated model height is '+h+' m.')+' '+ll;
   }
   $('#kind').textContent=kind;$('#name').textContent=name;$('#story').textContent=story;
   frame();
 }
 function close(){player.stop();sim.stop();mode='';at=-1;detail=null;render();sync()}
 function showSite(s,tour,instant=false){
   if(!s){close();return}
   sim.stop();detail=s;at=items.indexOf(s);mode=tour?'tour':'view';panel.scrollTop=0;
   render();sync();
   if(tour){
    player.visit(target(),instant||reduced.matches,s.seconds);
   }else{player.stop();go(target(),instant)}
 }
 for(const lang of ['ru','en'])$('#'+lang).onclick=()=>{
   language(lang);lights.refresh();movement.update();sync();render();if(!boot.hidden)status(phase,!$('#retry').hidden);
   translateLabels();
 };
 function translateLabels(){labels.set(marks.map(p=>({...p,n:place(p.n)})))}
 translateLabels();
 $('#search').onclick=()=>{
   if(mode==='search'){close();return}
   player.stop();sim.stop();mode='search';input.value='';archButton.setAttribute('aria-pressed',false);render();sync();if(!mobile.matches)input.focus()
 };
 archButton.onclick=()=>{
  input.value='';archButton.setAttribute('aria-pressed',archButton.getAttribute('aria-pressed')!=='true');filter();
 };
 input.oninput=()=>{archButton.setAttribute('aria-pressed',false);filter()};input.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()};
 $('#tour').onclick=()=>{
   if(mode==='tour'){close();return}
   showSite(items[0],true);
 };
 $('#next').onclick=()=>showSite(items[at+1],true);$('#back').onclick=()=>showSite(items[at-1],true);
 $('#stops').onchange=e=>showSite(items[e.target.selectedIndex],true);
 $('#stops').onpointerdown=()=>{if(player.playing)player.pause()};
 $('aside .close').onclick=close;$('#info').onclick=()=>$('dialog').showModal();$('dialog .close').onclick=()=>$('dialog').close();
 $('#labels').onclick=()=>{$('#labels').setAttribute('aria-pressed',labels.on=!labels.on)};
 $('#home').onclick=()=>{close();go(home())};
 function adjust(p){if(mode==='tour')player.manual();if(sim.active)Object.assign(rig.goal,p);else go(p)}
 $('#plus').onclick=()=>adjust({dist:Math.max(rig.minDist,rig.goal.dist/1.6)});
 $('#minus').onclick=()=>adjust({dist:Math.min(57000,rig.goal.dist*1.6)});
 $('#north').onclick=()=>adjust({az:0,tilt:68});
 addEventListener('keydown',e=>{
   if($('dialog').open)return;
   if(e.key==='Escape')close();
   if(e.target.matches('input,select'))return;
   if(mode==='tour'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();e.stopImmediatePropagation();
     if(!e.repeat)$(e.key==='ArrowRight'?'#next':'#back').click();
    }
    if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();if(!e.repeat)$('#autoplay').click()}
   }
   if(e.key==='Home')$('#home').click();
   if(e.key==='/'){e.preventDefault();$('#search').click()}
 },true);
 let origin;
 canvas.addEventListener('pointerdown',e=>origin=[e.clientX,e.clientY]);
 canvas.onclick=e=>{
   if(!origin||Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>5||mode==='tour')return;
   if(sim.active){close();return}
   const ray=rig.ray(e.clientX,e.clientY),id=pickBridge(ray),b=city.pick(ray),hit=pickSite(ray);
   if(hit&&(!b||hit.distance<=ray.origin.distanceTo(b.point)+.1)){
     showSite(views.find(v=>v.id===hit.object.userData.id),false);return
   }
   if(id){showSite(items.find(s=>s.id===id),false);return}
   if(!b){close();return}
   detail=b;mode='building';render();sync();
 };
 canvas.addEventListener('webglcontextlost',()=>status('lost',true));
 const stop=Number(query.get('stop')),site=views.find(s=>s.id===query.get('view'));
 if(query.get('tour')===route.id)showSite(items[Number.isInteger(stop)&&stop>=1&&stop<=items.length?stop-1:0],true,true);
 else if(site)showSite(site,false,true);
 else if(query.has('ride'))movement.start(query.get('ride'),true);
 const {gx0,gn0,gw,gh,cell}=city.meta;
 engine.onFrame.push(()=>{
   const p=rig.goal;
   p.x=Math.min(gx0+cell*(gw-1)-500,Math.max(gx0+500,p.x));
   const margin=sim.active==='island'||detail?.id==='aquarium'?200:500;
   p.z=Math.min(-gn0-margin,Math.max(-gn0-cell*(gh-1)+margin,p.z));p.dist=Math.min(57000,p.dist);
   labels.el.hidden=!!sim.active||['tour','view','motion'].includes(mode);if(!labels.el.hidden)labels.update();
   $('#north svg').style.transform='rotate('+(-rig.pose.az)+'deg)';
   if(!boot.hidden&&phase!=='lost'&&(city.loadedOnce||city.frame>16&&city.stats().tiles>30)){boot.hidden=true;document.body.dataset.ready='true'}
 });
 // Prepare visible geometry before spending frames on shadow and water passes.
 const begin=performance.now(),matrix=new Matrix4();
 do{
   rig.update(.10);
   engine.frustum.setFromProjectionMatrix(matrix.multiplyMatrices(rig.cam.projectionMatrix,rig.cam.matrixWorldInverse));
   city.update(rig.cam,engine.frustum,rig.focus,7);
   if(city.loadedOnce)break;
   await new Promise(resolve=>setTimeout(resolve,12));
 }while(performance.now()-begin<2600);
 engine.start();
 setTimeout(()=>{if(!boot.hidden&&phase==='blocks')status('slow',true)},35000);
}
start().catch(e=>{console.error(e);status('error',true)});
