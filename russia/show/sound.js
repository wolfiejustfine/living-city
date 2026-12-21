import {clamp,ease} from './director.js';
const layers=['surf','wind','port','steps','voices'];
// Distance to the observed foreground and altitude are treated separately.
export function mixAt(p,t,cfg,boat){
 const [x,z,d,az,tilt,y]=p, a=az*Math.PI/180;
 const H=Math.max(0,y+d*Math.sin(tilt*Math.PI/180));
 const low=.19+.81/(1+H/260);
 const near=([sx,sz],k)=>1/(1+(Math.hypot(sx-x,sz-z)/k)**2);
 const side=([sx,sz])=>.81*Math.tanh(((sx-x)*Math.cos(a)+(sz-z)*Math.sin(a))/230);
 const sea=near(cfg.sea,940),port=near(cfg.port,388),crowd=near(cfg.quay,350);
 const pass=boat||[-1210+t*.3,3510-t*5];
 const enter=ease((t-1.6)/5.5),level=cfg.gain*enter*low;
 return [
  [.50*level*(.38+.62*sea),side(cfg.sea)*.68],
  [.26*level*(.24+.76*sea),-.40*side(cfg.sea)+.15*Math.sin(t*.51)],
  [.40*level*(.16+.68*port+.36*near(pass,520)),side(pass)],
  [.19*level*crowd,side(cfg.quay)*.54+.33*Math.sin(t*.78)],
  [.33*level*crowd,side(cfg.quay)*.78]
 ];
}
export async function makeGraph(ctx){
 const master=ctx.createGain(),comp=ctx.createDynamicsCompressor();
 master.gain.value=0;master.connect(comp);comp.connect(ctx.destination);
 comp.threshold.value=-12;comp.ratio.value=4;comp.knee.value=8;
 const tracks=await Promise.all(layers.map(async name=>{
  const r=await fetch('media/'+name+'.mp3');
  if(!r.ok)throw Error(name);
  const buffer=await ctx.decodeAudioData(await r.arrayBuffer());
  const src=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner();
  src.buffer=buffer;src.loop=true;gain.gain.value=0;
  src.connect(gain);gain.connect(pan);pan.connect(master);
  return {src,gain:gain.gain,pan:pan.pan};
 }));
 const at=ctx.currentTime;
 tracks.forEach(({src},i)=>src.start(at,[.1,5,9,0,3][i]));
 return {tracks,master,comp,set(mix,vol,time=ctx.currentTime){
  tracks.forEach(({gain,pan},i)=>{
   gain.setTargetAtTime(mix[i][0],time,.31);pan.setTargetAtTime(mix[i][1],time,.27)
  });master.gain.setTargetAtTime(vol,time,.085)
 }}
}
export class Ambience{
 constructor(cfg,onFail){this.cfg=cfg;this.fail=onFail;this.volume=.72;this.mute=true}
 enable(){
  this.mute=false;
  try{
   if(this.ctx){this.resume();return}
   const ctx=this.ctx=new AudioContext();
   this.resume();
   makeGraph(ctx).then(g=>{if(ctx===this.ctx)this.graph=g}).catch(()=>this.error(ctx));
  }catch{this.error(this.ctx)}
 }
 resume(){
  const c=this.ctx;if(!c||this.mute)return;
  try{c.resume().catch(()=>this.error(c))}catch{this.error(c)}
 }
 error(c){if(c!==this.ctx)return;this.mute=true;this.close();this.fail()}
 pause(){if(this.ctx)this.ctx.suspend().catch(()=>{})}
 tick(p,t,boat){
  if(this.graph)this.graph.set(mixAt(p,t,this.cfg,boat),this.mute?0:this.volume)
 }
 close(){
  if(this.graph){
   for(const {src} of this.graph.tracks){try{src.stop();src.disconnect()}catch{}}
   this.graph.master.disconnect();this.graph.comp.disconnect();this.graph=null
  }
  if(this.ctx){this.ctx.close().catch(()=>{});this.ctx=null}
 }
}
