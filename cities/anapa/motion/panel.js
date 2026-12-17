import {motion,scenes} from './index.js';
import {t} from '../i18n/ui.js';

export function movingPanel(engine,lights,reduced,open,go,sync){
 const $=s=>document.querySelector(s),box=$('#layers'),watch=$('#watch');
 const sim=motion(engine,lights,reduced,()=>{update();sync()});
 const options={},routes={};
 for(const layer in sim.state){
  const btn=document.createElement('button');
  btn.onclick=()=>{
   sim.state[layer]=!sim.state[layer];
   if(sim.active&&layer===scenes[sim.active][0])sim.stop();
   update()
  };
  btn.dataset.layer=layer;options[layer]=btn;box.append(btn);
 }
 for(const id in scenes){
  const btn=document.createElement('button');
  btn.onclick=()=>start(id,false);
  btn.dataset.ride=id;routes[id]=btn;$('#rides').append(btn);
 }
 function start(id,instant){
  if(!Object.hasOwn(scenes,id))return;
  open();
  const target=sim.view(id);
  update();sync();go(target,instant);
 }
 function update(){
  for(const [key,b] of Object.entries(options)){
   b.textContent=t(key);b.setAttribute('aria-pressed',String(sim.state[key]));
  }
  for(const [key,b] of Object.entries(routes))b.textContent=t('ride_'+key);
  for(const b of document.querySelectorAll('.pause')){
   b.setAttribute('aria-label',t(sim.paused?'resumeMotion':'pauseMotion'));b.textContent=t(sim.paused?'play':'pause');
   b.title=t(sim.paused?'play':'pause');
  }
  watch.hidden=!sim.active;
  $('#watch').setAttribute('aria-label',t('sim'));
  $('#trackname').textContent=sim.active?t('ride_'+sim.active):'';
  document.body.dataset.ride=sim.active;
 }
 for(const b of document.querySelectorAll('.pause'))b.onclick=()=>sim.pause();
 $('#unfollow').onclick=sim.stop;
 update();
 return {sim,update,start};
}
