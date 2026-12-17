import {guidePlayer} from '../tour/guide.js';
import guide from '../tours.json';
import {movingPanel} from '../motion/panel.js';
import {landmarks} from '../landmarks/sites.js';
import {lighthouse} from '../landmarks/index.js';
import {Matrix4} from 'three';
import {Engine} from '../../../web/src/engine/engine.ts';

import {Labels} from '../../../web/src/ui/labels.ts';
import {toLat,toLon} from '../../../shared/geo.ts';
import {CITY} from '../../../shared/city.ts';
import {localFetch} from './reader.js';
import {indexPlace,lookup} from '../i18n/places.js';
import {en,tr,place,localize,language,t} from '../i18n/ui.js';

import {lighting} from '../lighting/index.js';
import views from '../views.json';
const $=s=>document.querySelector(s), boot=$('#boot'), canvas=$('canvas'), panel=$('aside'),input=$('input');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:610px)');
const route=guide.tours[0],items=route.stops.map(stop=>({...views.find(v=>v.id===stop.id),...stop}));
let phase='terrain';
function status(key,fail=false){
 phase=key; boot.hidden=false;
 $('#boot p').textContent=t(phase);
 $('#retry').textContent=t('retry');$('#retry').hidden=!fail;
}
localize();status('terrain');
async function start(){
 const engine=new Engine(canvas,true),rig=engine.rig,city=engine.city;
 const q=new URL(location.href).searchParams.get('quality');
 engine.setQuality(['mini','low','medium','high'].includes(q)?q:'auto');
 city.detailRange=4100;
 if(__PAGES__)city.onTilePlan=localFetch.plan;
 rig.minDist=33;
 const home=()=>mobile.matches?CITY.view.openPhone:CITY.view.open;
 rig.snap(home());
 await city.init(()=>{});status('blocks');

 const lights=lighting(engine,reduced);
 const pickTower=lighthouse(engine),pickSite=landmarks(engine);
 const labels=new Labels(engine); $('.shade').after(labels.el);
 const edge=new IntersectionObserver(rows=>{for(const r of rows)r.target.classList.toggle('cut',r.intersectionRatio<.98)},{rootMargin:'-8px -8px -82px -8px',threshold:[.98]});
 new MutationObserver(rows=>rows.forEach(r=>{r.addedNodes.forEach(n=>edge.observe(n));r.removedNodes.forEach(n=>edge.unobserve(n))})).observe(labels.el,{childList:true});
 const raw=await (await localFetch('/city/places.json')).json();
 const data=CITY.places.map(([n,p],i)=>({n,...p,i})),featured=data.map(indexPlace);
 const marks=CITY.labels.water.map(([n,x,z,hi])=>({n,x,z,hi,lo:.58,rank:1,cls:'water'}));

 for(const p of data.filter(p=>p.i<10||views[p.i].architecture)){
   if(!marks.some(m=>m.n===p.n))marks.push({...p,rank:2,cls:'mark',lo:.4,hi:7,pad:17});
 }
 const inside=(x,y)=>Math.abs(x)<10900&&Math.abs(y)<10400;
 for(const {n,k,x,y} of [...raw.places,...raw.poi]){
   if(!n||!inside(x,y))continue;
   data.push({n,x,z:-y});
   if(!featured.some(f=>f.n===n)&&['island','suburb','neighbourhood','village'].includes(k))marks.push({n,x,z:-y,rank:9,cls:'hood',lo:2,hi:16});
 }
 for(const [n,x,y] of raw.streets)if(n&&inside(x,y)){
   data.push({n,x,z:-y});
   if(n.length<36)marks.push({n,x,z:-y,rank:18,cls:'st',lo:0,hi:.64});
 }

 let index,mode='',detail=null,at=-1;
 const query=new URL(location.href).searchParams;
 const jumps=[...document.querySelectorAll('.jump')];
 const movement=movingPanel(engine,lights,reduced,()=>{
   mode='';detail=null;render();
 },go,sync);
 const sim=movement.sim;
 const {player,refresh}=guidePlayer(engine,reduced,
   ()=>({active:mode==='tour',index:at,count:items.length}),i=>visit(i));
 function visit(i,instant=false){
   if(i<0||i>=items.length){close();return}
   sim.stop();at=i;mode='tour';detail=items[i];panel.scrollTop=0;render();sync();
   player.visit(target(),instant||reduced.matches,detail.seconds);
 }
 $('#tour').onclick=()=>{
   if(mode==='tour'){close();return}
   visit(0);
   if(!reduced.matches)player.play();
   $('#autoplay').focus({preventScroll:true});
 };
 $('#next').onclick=()=>visit(at+1);
 $('#back').onclick=()=>visit(at-1);
 $('#stops').onchange=e=>visit(e.target.selectedIndex);
 $('#stops').onpointerdown=()=>{if(player.playing)player.pause()};
 $('#motion').onclick=()=>{
   player.stop();
   if(mode==='motion'){close();return}
   sim.stop();mode='motion';detail=null;panel.scrollTop=0;render();sync();
 };
 function sync(){
   try{
     const u=new URL(location.href);
     u.searchParams.set('lang',document.documentElement.lang);
     u.searchParams.delete('tour');u.searchParams.delete('stop');
     if(mode==='tour'){u.searchParams.set('tour',route.id);u.searchParams.set('stop',at+1)}
     if(mode==='view'||mode==='sea')u.searchParams.set('view',detail.id);
     else u.searchParams.delete('view');
     if(sim.active)u.searchParams.set('ride',sim.active);else u.searchParams.delete('ride');
     history.replaceState(null,'',u);
   }catch{}
 }
 function frame(){
   const cam=rig.cam,w=canvas.clientWidth,h=canvas.clientHeight;
   if(!['view','building','tour'].includes(mode)||!w||!h){cam.clearViewOffset();return}
   const r=panel.getBoundingClientRect();
   if(mode==='tour'){
     const portrait=w<=610&&h>520;
     const right=$('#controls').getBoundingClientRect();
     const top=portrait?$('#skystrip').getBoundingClientRect().bottom:h<=520?60:92;
     const bottom=portrait?r.top:h<=520?h-20:$('#dock').getBoundingClientRect().top;
     cam.setViewOffset(w,h,portrait?0:((right.width?w-right.left:0)-r.right)/2,(h-bottom-top)/2,w,h);
     return;
   }
   if(w<=610&&h>520)cam.setViewOffset(w,h,0,(h-r.top-150)/2,w,h);
   else cam.setViewOffset(w,h,((w>610&&h>520?76:0)-r.right)/2,0,w,h);
 }
 new ResizeObserver(frame).observe(panel);
 addEventListener('resize',()=>{
   frame();
   if(mode==='tour'&&!player.detached){player.finishLeg();rig.snap(target());refresh()}
 });
 function go(p,instant=false){if(instant||reduced.matches||rig.follow)rig.snap(p);else rig.flyTo(p)}
 let architecture=false;
 const special=featured.filter(p=>views.find(v=>v.n===p.n)?.architecture);
 for(const button of document.querySelectorAll('#categories button'))button.onclick=()=>{
   architecture=button.dataset.i==='architecture';input.value='';filter()
 };
 function filter(){
   for(const button of document.querySelectorAll('#categories button'))button.setAttribute('aria-pressed',architecture===(button.dataset.i==='architecture'));

   const list=$('#results'),rows=input.value.trim()?lookup(architecture?special:(index??=data.map(indexPlace)),input.value,35):(architecture?special:featured);
   list.replaceChildren();list.scrollTop=0;
   rows.forEach((p,i)=>{
     const b=document.createElement('button'),em=document.createElement('em');em.textContent=String(i+1).padStart(2,'0');
     b.append(em,en()?p.en:p.n);b.title=en()?p.n:p.en;
     b.onclick=()=>{
       const s=views.find(a=>a.n===p.n);

       if(s)showSite(s);
       else{close();go({x:p.x,z:p.z,az:20,tilt:44,dist:1250})}
     };list.append(b)
   });
   if(!rows.length)list.textContent=t('empty');
 }
 function render(){
   const search=mode==='search',tour=mode==='tour';
   panel.classList.toggle('touring',tour);
   $('#routeTitle').hidden=$('#route').hidden=!tour;
   $('#tour').setAttribute('aria-pressed',String(tour));
   $('#tour span').textContent=t(tour?'endTour':'tour');
   panel.hidden=!mode||mode==='sea';$('#lookup').hidden=!search;$('#return').hidden=search||mode==='motion'||tour;
   $('#simulation').hidden=mode!=='motion';
   $('#motion').setAttribute('aria-pressed',mode==='motion');
   $('#search').setAttribute('aria-pressed',search);
   for(const b of jumps)b.setAttribute('aria-pressed',(mode==='view'||mode==='sea')&&detail.id===b.dataset.go);
   let name='',kind='',story='';
   if(mode==='motion'){kind=t('sim');name=t('motion');story=t('hint')}
   if(search){name=t('places');filter()}
   if(tour){
     $('#journey').textContent=tr(route.n,route.name);
     const two=n=>String(n).padStart(2,'0');
     $('#counter').textContent=two(at+1)+' / '+two(items.length);
     $('#stops').replaceChildren(...items.map((s,i)=>new Option(two(i+1)+' · '+place(s.n),String(i))));
     $('#stops').selectedIndex=at;
     $('#back').disabled=at===0;
     const last=at===items.length-1,button=$('#next');
     button.title=t(last?'endTour':'nextStop');button.setAttribute('aria-label',button.title);
     button.querySelector('path').setAttribute('d',last?'m4 12 5 5L20 6':'m10 5 7 7-7 7');
     name=place(detail.n);story=tr(detail.t,detail.en);kind=detail.architecture?t('approx'):'';
     refresh();
   }
   if(mode==='view'){
     kind=detail.architecture?t('approx'):t('view');name=place(detail.n);story=tr(detail.t,detail.en)
   }
   if(mode==='building'){
     kind=t('building');name=detail.name?place(detail.name):t('unnamed');
     const h=Math.round(detail.top-detail.base),ll=toLat(detail.z).toFixed(5)+', '+toLon(detail.x).toFixed(5);
     story=tr('Высота в модели около '+h+' м.','Estimated model height is '+h+' m.')+' '+ll;
   }
   $('#kind').textContent=kind;$('#name').textContent=name;$('#story').textContent=story;
   frame();
 }

 function close(){
   const ended=mode==='tour';
   player.stop();sim.stop();mode='';detail=null;render();sync();
   if(ended)$('#tour').focus({preventScroll:true})
 }
 function showSite(s,instant=false){
   player.stop();sim.stop();
   if(s.id==='horizon'){
     mode='sea';detail=s;render();sync();
     const pose=CITY.places.find(([n])=>n===s.n)[1];
     go({...pose,dist:mobile.matches?185:135,az:mobile.matches?299:295},instant);
     return
   }
   mode='view';detail=s;panel.scrollTop=0;render();sync();
   go(target(),instant);
 }
 function target(){
   const s=detail,p=CITY.places.find(([n])=>n===s.n)[1];
   const portrait=mobile.matches&&innerHeight>520;
   const available=portrait?innerWidth:innerWidth-panel.getBoundingClientRect().right-(innerHeight>520?76:0);
   const fit=s.architecture&&s.id!=='lighthouse'?Math.max(portrait?1.54:1,innerHeight*.9/Math.max(145,available)):(portrait?1.55:innerWidth<960?1.18:1);
   if(mode==='tour'){
     const h=innerHeight,rect=panel.getBoundingClientRect();
     const gutter=portrait?rect.top-$('#skystrip').getBoundingClientRect().bottom:h<=520?h-80:$('#dock').getBoundingClientRect().top-92;
     const factor=Math.max(fit, s.architecture?Math.max(.82*h/Math.max(145,gutter),1.045*h/Math.max(145,available)):1);
     return {...p,dist:Math.min(53000,p.dist*factor)};
   }
   return {...p,dist:Math.min(53000,p.dist*fit)};
 }
 for(const lang of ['ru','en'])$('#'+lang).onclick=()=>{
   language(lang);lights.refresh();movement.update();sync();render();if(!boot.hidden)status(phase,!$('#retry').hidden);
   translateLabels();
 };
 function translateLabels(){labels.set(marks.map(p=>({...p,n:place(p.n)})))}
 translateLabels();
 for(const b of jumps)b.onclick=()=>showSite(views.find(v=>v.id===b.dataset.go));
 $('#return').onclick=$('#search').onclick=()=>{
   if(mode==='search'){close();return}
   architecture=false;player.stop();sim.stop();mode='search';detail=null;input.value='';panel.scrollTop=0;render();sync();if(!mobile.matches)input.focus()
 };
 input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()};
 $('aside .close').onclick=close;$('#info').onclick=()=>$('dialog').showModal();$('dialog .close').onclick=()=>$('dialog').close();
 $('#labels').onclick=()=>{$('#labels').setAttribute('aria-pressed',labels.on=!labels.on)};
 $('#home').onclick=()=>{close();go(home())};
 function adjust(p){if(mode==='tour')player.manual();go(p)}
 $('#plus').onclick=()=>adjust({dist:Math.max(rig.minDist,rig.goal.dist/1.6)});
 $('#minus').onclick=()=>adjust({dist:Math.min(57000,rig.goal.dist*1.6)});
 $('#north').onclick=()=>adjust({az:0,tilt:68});

 addEventListener('keydown',e=>{
   if($('dialog').open)return;
   if(e.key==='Escape')close();
   if(e.target.matches('input,select')){e.stopImmediatePropagation();return}
   if(mode==='tour'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
     const key=e.key;
     if(['ArrowRight','ArrowLeft',' '].includes(key)){
       if(key===' '&&e.target.closest('button:not(#autoplay)'))return;
       e.preventDefault();e.stopImmediatePropagation();
       if(!e.repeat)$(key===' '?'#autoplay':key==='ArrowRight'?'#next':'#back').click();
       return;
     }
   }
   if(e.key==='Home')$('#home').click();
   if(e.key==='/'){e.preventDefault();$('#search').click()}
 },true);
 canvas.onclick=e=>{
   if(rig.wasDrag||mode==='tour')return;
   const ray=rig.ray(e.clientX,e.clientY),b=city.pick(ray),hit=[pickTower(ray),pickSite(ray)].filter(Boolean).sort((a,b)=>a.distance-b.distance)[0];
   if(hit&&(!b||hit.distance<=ray.origin.distanceTo(b.point)+.1)){showSite(views.find(v=>v.id===(hit.object.userData.id||'lighthouse')));return}
   if(!b){close();return}
   sim.stop();detail=b;mode='building';render();sync();
 };
 canvas.addEventListener('webglcontextlost',()=>status('lost',true));
 const site=views.find(s=>s.id===query.get('view'));
 const stop=Number(query.get('stop'));
 if(query.get('tour')===route.id)visit(Number.isInteger(stop)&&stop>=1&&stop<=items.length?stop-1:0,true);
 else if(site)showSite(site,true);
 else if(query.has('ride')){movement.start(query.get('ride'),true);sync()}
 else if(['view','tour','stop'].some(k=>query.has(k)))sync();
 const {gx0,gn0,gw,gh,cell}=city.meta;
 engine.onFrame.push(()=>{
   const p=rig.goal;
   p.x=Math.min(gx0+cell*(gw-1)-500,Math.max(gx0+500,p.x));

   const margin=500;
   p.z=Math.min(-gn0-margin,Math.max(-gn0-cell*(gh-1)+margin,p.z));p.dist=Math.min(57000,p.dist);

   labels.el.hidden=!!sim.active||['tour','view','building','sea','motion'].includes(mode);if(!labels.el.hidden)labels.update();
   if(query.has('inspect'))canvas.dataset.camera=JSON.stringify(rig.pose);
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
