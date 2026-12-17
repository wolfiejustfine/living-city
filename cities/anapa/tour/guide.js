import {director} from './flight.js';
import {t} from '../i18n/ui.js';

export function guidePlayer(engine,reduced,state,jump){
 const {rig,city}=engine;
 const btn=document.querySelector('#autoplay'),bar=document.querySelector('#routeBar');
 const modal=document.querySelector('dialog');
 const player=director(rig,()=>{
  const {index,count}=state();
  if(index===count-1)player.stop();else jump(index+1);
 },refresh);
 function refresh(){
  const {index,count}=state(),last=index===count-1;
  const replay=last&&!player.playing&&!player.flying&&!player.detached;
  const label=t(player.playing?'pause':replay?'replay':player.detached||player.paused?'resumeTour':'autoplay');
  document.body.dataset.tourState=player.playing?'playing':player.detached?'manual':'paused';
  btn.querySelector('span').textContent=label;
  btn.setAttribute('aria-pressed',String(player.playing));
  btn.title=label;
  btn.dataset.icon=player.playing?'pause':replay?'replay':'play';
  bar.style.setProperty('--count',count);
  bar.style.setProperty('--progress',Math.max(0,index+player.progress)/count);
  previousProgress=-1;
 }
 btn.onclick=()=>{
  const {index,count}=state();
  if(player.playing){player.pause();return}
  if(player.detached)jump(index);
  else if(index===count-1&&!player.flying)jump(0);
  player.play();
 };
 let previous=0,previousProgress=-1;
 const update=rig.update.bind(rig);
 rig.update=dt=>{
  const now=performance.now(),delta=previous?Math.min(.25,(now-previous)/1000):0;
  previous=now;
  const {active,index,count}=state();
  if(active){
   const flying=player.flying;
   player.tick(delta,city.pending===0,document.hidden||modal.open||!document.body.dataset.ready);
   if(flying&&!player.flying)refresh();
   document.body.dataset.flying=String(player.flying);
   const done=!player.playing&&!player.flying&&index===count-1?1:player.progress;
   const value=((index===state().index)?index+done:state().index)/count;
   if(Math.abs(previousProgress-value)>.0005){
    previousProgress=value;
    bar.style.setProperty('--progress',value);
   }
  }
  update(dt);
 };
 const onUser=rig.onUser;
 rig.onUser=()=>{
  if(state().active&&!player.detached)player.manual();
  onUser?.();
 };
 document.addEventListener('visibilitychange',()=>previous=0);
 reduced.addEventListener('change',()=>{if(reduced.matches&&state().active){player.finishLeg();player.pause()}});
 return {player,refresh};
}
