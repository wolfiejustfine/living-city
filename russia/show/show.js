import {profiles} from './profiles.js';
import {install,camera,mix,ease,clamp} from './director.js';
import {Ambience} from './sound.js';
const $=s=>document.querySelector(s),id=x=>document.getElementById(x);
const q=new URL(location.href).searchParams;
const key=Object.hasOwn(profiles,q.get('profile'))?q.get('profile'):'anapa', P=profiles[key];
const w=id('wide'),c=id('city'),body=document.body,photo=id('photo'),still=id('still'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let lang=q.get('lang')==='en'?1:0,L=(ru,en)=>lang?en:ru,txt=v=>v[lang],lc=()=>L('ru','en');
let clock=0;
const cuts=P.order.map(k=>{const s={...P.shots[k],k,at:clock};clock+=s.seconds;return s});
const length=clock,first=cuts[1].at;
const byKey=k=>cuts.find(s=>s.k===k);
let t=byKey(q.get('scene'))?.at||0,playing=false,started=false,manual=-1,free=false,done=false,blend=null,scene,last=0,stopped=false,dirty=true;
let lens,cam,failed=false,loading=0,noteUntil=0,frameId,wasWaiting=false,software=false,submitted=0,held=false;
let metrics={frames:[],poses:[],changes:[],wait:0},diagnostic=q.has('inspect'),lastPose,previousKey='',lastRoute='';
const pre=P.photos.map(a=>{let i=new Image();i.src=a.file;return i});
const amb=new Ambience(P.sound,()=>{tell(L('Звук недоступен. Показ продолжается.','Audio unavailable. The film will continue.'));buttons()});
const seconds=n=>'0:'+String(Math.floor(n+.001)).padStart(2,'0');
const hasPhoto=j=>pre[j].complete&&pre[j].naturalWidth>0;
const poseOf=()=>cam.pose(scene.k,(t-scene.at)/scene.seconds,t);
const label=(el,v)=>{el.title=v;el.setAttribute('aria-label',v)};
const word=(k,s)=>{if(id(k).textContent!==s)id(k).textContent=s};
function tell(v,duration=3200){word('note',v);noteUntil=performance.now()+duration}
function updateURL(){
 const p=new URL(location.href);p.searchParams.set('lang',lc());p.searchParams.set('profile',key);
 if(started)p.searchParams.set('scene',scene.k);
 if(manual>=0)p.searchParams.set('compare',P.photos[manual].id);else if(started&&pendingPair<0)p.searchParams.delete('compare');
 if(p.href!==lastRoute){history.replaceState(null,'',p);lastRoute=p.href}
}
function styles(){
 body.style.setProperty('--accent',P.accent);
 document.documentElement.lang=lc();document.title=txt(P.name)+' · '+L('Живые города','Living Cities');
 word('brand',L('Живые города','Living Cities'));word('lang',L('EN','RU'));
 label(id('lang'),L('Switch to English','Переключить на русский'));label(id('exit'),L('В атлас','Back to atlas'));label(id('info'),L('Об этом показе','About this film'));
 word('badge',P.demo?L('Демонстрационная версия','Demo edition'):'');
 word('kicker',txt(P.coast)+'  /  '+Math.round(length)+L(' секунд',' seconds'));
 word('title',txt(P.intro));word('subtitle',txt(P.cover||P.sub));
 if(P.logo){id('logo').src=P.logo;id('logo').hidden=false}
 $('#start span').textContent=L('Смотреть со звуком','Play with sound');word('silent',L('Без звука','Play muted'));
 $('#quick span').textContent=L('Сразу в город','Skip the atlas');
 word('backup',L('Резерв без 3D','Still version'));
 word('meta','© OpenStreetMap contributors  ·  '+L('Фото','Photo')+' © Andrew Butko, 2023  ·  CC BY-SA 4.0');
 word('jump',L('В город','Skip intro'));
 $('#walk span').textContent=txt(P.button);
 label(id('restart'),L('Сначала','Restart'));label(id('volume'),L('Громкость','Volume'));label(id('split'),L('Граница фотографии','Photo divider'));
 id('backup').href='reserve.html?profile='+key+'&lang='+lc();
 id('city').title=txt(P.intro);word('address',txt(P.address));$('#pin b').textContent=txt(P.intro);
 const attribution=L('Фотографии','Photographs')+' © Andrew Butko, 08.08.2023 · Wikimedia Commons · ';
 $('#credits article').innerHTML='<h3>'+L('О показе','About this film')+'</h3><p>'+L('Независимая демонстрация Алана Кодзаева. Сотрудничество с организацией не подтверждено.','Independent demonstration by Alan Kodzaev. No partnership with the venue is implied.')+'</p><p>'+L('Здания и высоты приблизительны. Суда, люди, погода и звук смоделированы. Время условное.','Approximate buildings and heights. Boats, people, lighting and audio are simulated.')+'</p><p>'+attribution+'<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. '+L('Размер и кадрирование изменены.','Resized and cropped.')+' '+P.photos.map(a=>'<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:2023-08-08._Анапа_DSC_'+a.number+'.jpg">'+txt(a.label)+'</a>').join(' · ')+'</p><p>© OpenStreetMap contributors · ODbL · Terrain Tiles · Living Boston · <a target="_blank" href="../atlas/credits.html#'+lc()+'">'+L('Данные атласа','Map data')+'</a> · <a target=\"_blank\" href=\"credits.txt\">'+L('Авторы и лицензии','Credits and licences')+'</a></p><p>'+L('Пробел — пауза. Стрелки — по планам. Потяни карту для ручного управления. Esc закрывает сравнение или возвращает к атласу.','Space pauses. Arrow keys change shots. Drag to explore. Esc closes comparison or returns to the atlas.')+'</p>';
 cuts.forEach((s,i)=>label(id('timeline').children[i],txt(s.title||P.title)));
 buttons();caption();dirty=true
}
function buttons(){
 const run=playing&&!done&&manual<0;
 label(id('play'),done&&manual<0?L('Повторить','Replay'):run?L('Пауза','Pause'):L('Продолжить','Resume'));
 $('#play path').setAttribute('d',run?'M8 5v14m8-14v14':'M8 5l11 7-11 7Z');
 $('#play path').style.fill=run?'none':'currentColor';
 label(id('sound'),amb.mute?L('Включить звук','Unmute'):L('Выключить звук','Mute'));
 id('waves').setAttribute('d',amb.mute?'M16 9l6 6m-6 0 6-6':'M16 8q4 4 0 8m3-11q7 7 0 14');
 id('sound').setAttribute('aria-pressed',String(!amb.mute));
 id('jump').hidden=t>=first||manual>=0;
 word('pair',manual<0?L('Фото / 3D','Photo / 3D'):L('К показу','Back'));
 word('switchPhoto',txt(P.photos[manual===0?1:0].label));
 body.classList.toggle('manual',manual>=0);body.classList.toggle('finish',done);
 id('walk').hidden=!done;
}
function caption(){
 if(!scene)return;
 const fin=done&&manual<0;
 word('location',fin?txt(P.address):scene.k==='russia'?L('Россия  /  Краснодарский край','Russia  /  Krasnodar Krai'):txt(P.intro)+'  /  '+txt(P.coast));
 word('caption',txt(fin?P.title:scene.title||P.title));word('description',fin?txt(P.sub):'');
 word('year',manual<0?'':txt(P.photos[manual].label)+' · 2023');
 updateURL()
}
function marks(v,opacity){
 const ok=!!P.poi&&opacity>0&&manual<0&&lens&&v;
 id('mapMark').hidden=!ok;id('address').hidden=!ok;
 if(!ok)return;
 const {x,z,roof,footprint}=P.poi,project=(x,z)=>lens.project(x,z,roof);
 const [sx,sy,sz]=project(x,z);
 if(sz>1||sx<0||sx>innerWidth||sy<0||sy>innerHeight){id('address').hidden=true;id('mapMark').hidden=true;return}
 id('roof').setAttribute('points',footprint.map(([x,z])=>project(x,z).slice(0,2).join(',')).join(' '));
 Object.assign(id('address').style,{left:sx+'px',top:sy-32+'px',opacity});id('mapMark').style.opacity=opacity;
}
function framePhoto(index,alpha){
 const a=P.photos[index],show=alpha>0&&hasPhoto(index);
 photo.style.opacity=show?alpha:0;
 if(show){
  if(still.getAttribute('src')!==a.file){still.src=a.file;still.alt=txt(a.label)}
  const px=x=>x+'px',pair=cam.pair(a),st=still.style;
  if(a.paired){
   const tall=innerWidth<innerHeight;
   Object.assign(st,{left:tall?'0':'50%',top:tall?'50%':'0',width:tall?'100%':'50%',height:tall?'50%':'100%',objectFit:'cover'});
  }else Object.assign(st,{left:px(pair.left),top:px(pair.top),width:px(pair.width),height:px(pair.height),objectFit:'fill'});
  photo.style.clipPath=manual===0?'inset(0 0 0 '+id('split').value+'%)':'none';
 }
 id('divide').hidden=manual!==0;
 const attrib=show?'© Andrew Butko · 08.08.2023 · CC BY-SA 4.0 · '+L('Модель условная','Approximate 3D'):'© OpenStreetMap contributors · '+L('Симуляция','Simulation');
 word('credit',attrib)
}
function position(){
 cam=camera(P,lens,innerWidth,innerHeight,reduce.matches);
 const side=manual>=0&&P.photos[manual].paired,tall=innerWidth<innerHeight;
 c.style.width=side&&!tall?'50%':'100%';c.style.height=side&&tall?'50%':'100%';
 id('pairLabels').style.flexDirection=side&&tall?'column':'row';
 id('pairLabels').style.height=side&&tall?'45%':'auto';
 dirty=true
}
function compare(j){
 if(!lens||!hasPhoto(j)){tell(L('Снимок пока недоступен','Photo unavailable'));return}
 playing=false;free=false;blend=null;manual=j;const split=Math.round(cam.pair(P.photos[0]).pose[6]*100);id('split').value=split;id('divide').style.setProperty('--divider',split+'%');
 amb.pause();position();caption();buttons()
}
function toggleCompare(){
 if(manual<0)compare(hasPhoto(0)?0:1);
 else{manual=-1;position();restore(false);caption();buttons()}
}
function restore(run){
 if(manual>=0){manual=-1;position()}
 if(free&&lens&&!reduce.matches&&t>=first)blend={pose:lens.read(),start:performance.now()};
 free=false;playing=run&&!done;dirty=true;
 if(playing)amb.resume();else amb.pause();
 buttons();caption()
}
function pause(){playing=false;amb.pause();buttons()}
function play(){
 if(done&&manual<0){seek(0,true);return}
 if(playing)pause();else restore(true)
}
function seek(time,run){
 t=Math.min(length,Math.max(0,time));done=t>=length;blend=null;manual=-1;free=false;position();
 scene=cuts.findLast(s=>t>=s.at);previousKey='';started=true;body.classList.remove('cover');
 if(t<first&&reduce.matches){t=first;scene=cuts[1]}
 last=performance.now();restore(run)
}
function start(sound){
 if(stopped)return;
 if(failed)return reserve();
 if(started)return;
 if(sound)amb.enable();
 seek(id('skip').checked?first:t,true);
 if(q.has('compare')){const i=P.photos.findIndex(a=>a.id===q.get('compare'));if(i>=0){pendingPair=i}}
}
let pendingPair=-1,runMs=0,runFrames=0;
function clear(){
 stopped=true;cancelAnimationFrame(frameId);amb.close();
 for(const [gl,f] of fences)if(!gl.isContextLost())gl.deleteSync(f);fences.clear();
 if(lens){lens.engine.manual=true;lens.engine.r.dispose();lens.engine.r.forceContextLoss();lens=null}
 c.remove();w.remove()
}
function reserve(){const url=id('backup').href;clear();location.replace(url)}
function leave(){
 const card=q.get('from')==='card'&&document.referrer.startsWith(location.origin+'/atlas/');
 clear();
 if(card&&q.get('lang')===lc())history.back();
 else location.replace('../atlas/?lang='+lc()+'#'+P.city)
}
function fail(){
 if(failed||stopped)return;
 failed=true;pause();
 if(started)reserve();
 else{tell(L('3D недоступно. Откроется резервный показ.','3D unavailable. Opening the still version.'),60000);$('#start span').textContent=L('Открыть резерв','Open backup');id('silent').hidden=true;id('quick').hidden=true}
}
function onFree(){
 if(!started||manual>=0||t<first)return;
 if(!free){free=true;blend=null;pause();dirty=true}
 if(lens)lens.controlled=false
}
function keyboard(e){
 if(id('credits').open||e.target.matches('input'))return;
 if(e.key==='Escape'){manual>=0?toggleCompare():leave();return}
 if(!started)return;
 if(e.key===' '&&!e.repeat){e.preventDefault();play()}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();seek(cuts[Math.min(cuts.length-1,Math.max(0,cuts.indexOf(scene)+(e.key==='ArrowRight'?1:-1)))].at,playing)}
}
function hook(){
 const v=c.contentWindow;
 if(!v.lens||!v.document.body?.dataset.ready)return;
 lens=v.lens;install(lens);lens.engine.manual=true;
 software=/SwiftShader|llvmpipe|Software Renderer/i.test(lens.engine.gpu);
 if(software&&!q.has('mini')){lens.engine.pxBudget=165000;lens.engine.resize()}
 lens.engine.canvas.addEventListener('webglcontextlost',fail);
 v.addEventListener('keydown',keyboard,true);v.addEventListener('resize',()=>{dirty=true});
 lens.rig.onUser=onFree;
 c.contentWindow.addEventListener('wheel',onFree,true);
 lens.set(cam.pose('bay',0,first));lens.engine.frame(.016,performance.now());
 dirty=true
}
function wait(now){
 if(!wasWaiting){loading=now;wasWaiting=true}
 if(now-loading>700)tell(L('Подготавливаем карту…','Preparing the map…'),700);
 if(now-loading>16000)fail();
}
// Software WebGL can accept whole seconds of commands before displaying one.
// Never queue another frame while a software renderer is still working.
const fences=new Map();
function checkpoint(gl){
 if(!gl?.fenceSync||gl.isContextLost())return;
 const prev=fences.get(gl);if(prev)gl.deleteSync(prev);
 const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 if(f){fences.set(gl,f);gl.flush()}else fences.delete(gl)
}
function busy(){
 for(const [gl,f] of fences){
  if(!gl.isContextLost()){
   if(gl.clientWaitSync(f,0,0)===gl.TIMEOUT_EXPIRED)return true;
   gl.deleteSync(f)
  }
  fences.delete(gl)
 }
 return false
}
function render(now,advance=true){
 if(stopped)return;
 const delta=last?Math.max(0,(now-last)/1000):0;last=now;
 if(now>noteUntil&&id('note').textContent)word('note','');
 if(!lens&&!failed){
  hook();
  if(!lens&&c.contentDocument?.querySelector('#retry:not([hidden])'))fail()
 }
 if(!started||document.hidden||failed)return;
 const wide=w.contentWindow?.wide;
 if(t<first&&!wide?.ready){wait(now);return}
 if(!lens&&t>=first-.84){
  if(t>=first){wait(now);return}
  t=first-.84;wait(now)
 }else if(wasWaiting){metrics.wait+=now-loading;wasWaiting=false;word('note','');if(t>first-1&&t<first&&now-loading>1600)t=first}
 if(pendingPair>=0&&lens){compare(pendingPair);pendingPair=-1}
 if(!playing&&!dirty&&!free&&!blend)return;
 if(software&&advance&&!dirty&&(now-submitted<40||busy())){last=now-1000*delta;return}
 submitted=now;
 dirty=false;
 if(playing&&advance&&!blend&&!wasWaiting){
  if(diagnostic&&delta>0)metrics.frames.push(delta*1000);
  t=Math.min(lens?length:first-.84,t+Math.min(1.6,delta));
 }
 const prev=scene;scene=cuts.findLast(s=>t>=s.at);
 if(scene!==prev||!previousKey){buttons();caption();if(diagnostic)metrics.changes.push([scene.k,now]);previousKey=scene.k}
 const u=(t-scene.at)/scene.seconds,local=t-scene.at;
 const cityMix=manual>=0?1:reduce.matches?+(t>=first):ease((t-first+.8)/1.15);
 const showWide=cityMix<1;
 w.style.opacity=showWide?'1':'0';c.style.opacity=lens?cityMix:'0';c.classList.toggle('active',cityMix===1&&manual<0);
 id('pin').hidden=true;
 if(showWide&&wide?.ready){
  const pt=wide.set(ease(t/first),P.city);
  if(software&&advance)checkpoint(wide.gl);
  if(pt&&t>2){Object.assign(id('pin').style,{left:pt[0]+'px',top:pt[1]-32+'px',opacity:ease(t-2)*(1-cityMix)});id('pin').hidden=false}
 }
 let p;
 if(lens){
  p=manual>=0?cam.pair(P.photos[manual]).pose:poseOf()||cam.pose('bay',0,first);
  if(manual===1){lens.sim.state.cars=false;const aspect=c.clientWidth/c.clientHeight;p[2]=Math.max(44,40/aspect);p[7]=.48}else lens.sim.state.cars=true;
  if(blend){
   const smooth=ease((now-blend.start)/1150);p=mix(blend.pose,p,smooth);
   p[2]+=Math.sin(Math.PI*smooth)**2*Math.min(6000,Math.hypot(blend.pose[0]-p[0],blend.pose[1]-p[1])*.7);
   if(smooth>=1)blend=null
  }
  if(!free)lens.set(p);
  lens.daylight(manual>=0?16:t,c.contentWindow);
  if(cityMix>0||t>first-1.6){
   if(playing&&advance&&delta>0&&cityMix===1){
    runFrames++;runMs+=delta*1000;
    if(runMs>=500){const e=lens.engine;e.frameMs=runMs/runFrames;e.fps=1000/e.frameMs;e.adapt(c.contentWindow.performance.now());runMs=runFrames=0}
   }
   // Skip fully occluded city passes while the original photograph covers the map.
   const occluded=manual<0&&!free&&scene.photo!=null&&hasPhoto(scene.photo)&&local>1.92&&local<4.92;
   if(!occluded||!advance){lens.engine.frame(Math.min(.1,delta),now);if(software&&advance)checkpoint(lens.engine.r.getContext())}
   if(free)p=lens.read();
   const pos=lens.rig.cam.position;
   if(diagnostic)metrics.poses.push([t,scene.k,pos.x,pos.y,pos.z,pos.y-lens.city.height(pos.x,pos.z),lens.engine.r.info.render.calls]);
  }
  const boat=lens.sim.ship(0);amb.tick(p,t,[boat.x,boat.z]);lastPose=p;
  marks(true,scene.k==='return'?ease((u-.35)/.42):scene.k==='end'?1:0);
 }
 const comparison=manual>=0;
 const a=comparison?1:!free&&scene.photo!=null?ease((local-.44)/1.34)*(1-ease((local-5.06)/1.6)):0;
 framePhoto(comparison?manual:scene.photo??0,a);
 const cut=['sail','cape','quay','pier','return'];
 let v=cut.includes(scene.k)?1-ease(local/.55):0;
 if(cut.includes(cuts[cuts.indexOf(scene)+1]?.k))v+=ease((local-scene.seconds+.45)/.45);
 id('veil').style.opacity=reduce.matches||free||comparison?0:v*.30;
 id('captions').style.opacity=done||reduce.matches?1:1-v*.95;
 cuts.forEach((s,i)=>id('timeline').children[i].style.setProperty('--pct',(100*clamp((t-s.at)/s.seconds))+'%'));
 word('time',seconds(t)+' / '+seconds(length));
 if(t>=length&&!done){done=true;pause();caption();buttons()}
}
function loop(){if(stopped)return;try{render(performance.now())}catch(err){console.error(err);fail()}if(!stopped)frameId=requestAnimationFrame(loop)}
for(const s of cuts){
 const b=document.createElement('button');b.style.setProperty('--seconds',s.seconds);b.onclick=()=>seek(s.at,playing||done);id('timeline').append(b)
}
w.addEventListener('load',()=>{dirty=true});
id('start').onclick=()=>start(true);id('silent').onclick=()=>start(false);id('exit').onclick=leave;
id('lang').onclick=()=>{lang=1-lang;try{localStorage.setItem('living-city.language',lc())}catch{}styles();updateURL()};
id('walk').onclick=()=>{clear();location.assign('../living-city/'+P.city+'/?lang='+lc()+'&'+P.action)};
id('play').onclick=play;id('restart').onclick=()=>seek(0,true);id('jump').onclick=()=>seek(first,true);
id('sound').onclick=()=>{if(amb.mute)amb.enable();else amb.mute=true;if(!playing)amb.pause();dirty=true;buttons()};
id('volume').oninput=e=>{amb.volume=e.target.value/100;if(amb.volume&&amb.mute)amb.enable();if(!playing)amb.pause();dirty=true;buttons()};
id('pair').onclick=toggleCompare;id('switchPhoto').onclick=()=>compare(manual===0?1:0);
id('split').oninput=e=>{id('divide').style.setProperty('--divider',e.target.value+'%');dirty=true};
id('info').onclick=()=>{pause();id('credits').showModal()};
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){pause();free=false;dirty=true}});
window.addEventListener('keydown',keyboard);
window.addEventListener('pagehide',clear);
window.addEventListener('pageshow',e=>{if(e.persisted&&stopped)location.reload()});
window.addEventListener('resize',position);
reduce.addEventListener('change',()=>{position();pause()});
id('pin').hidden=true;id('address').hidden=true;
w.src='../atlas/cinema.html?lang='+lc();
c.src='../living-city/'+P.city+'/cinema.html?lang='+lc()+'&light=day'+(q.has('mini')?'&quality=mini':'');
styles();position();frameId=requestAnimationFrame(loop);
if(diagnostic)window.screen16={get state(){return {t,playing,done,free,manual,ready:!!lens,atlas:!!w.contentWindow?.wide?.ready,sound:amb.ctx?.state,nodes:amb.graph?.tracks.length||0,gpu:lens&&{...lens.engine.r.info.memory},pose:lastPose}},metrics,amb,P,
 seek:(sec,run=false)=>seek(sec,run),draw(sec){t=sec;dirty=true;render(performance.now(),false)},get lens(){return lens},stop(){cancelAnimationFrame(frameId)}};
