export const every=600000,ttl=2700000;
export const url='https://api.open-meteo.com/v1/forecast?latitude=43.1&longitude=131.915&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,cloud_cover,precipitation,visibility,snow_depth&wind_speed_unit=ms&timeformat=unixtime';
export const modes=['now','day','sunset','night','fog'];
export const modeFor=k=>modes.includes(k)?k:'now';
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Vladivostok',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export const localTime=ms=>clock.format(ms);
export const fresh=(t,now)=>Number.isFinite(t)&&t<=now+30000&&now-t<ttl;
const clamp=(x,a,b,d)=>Number.isFinite(x)?Math.max(a,Math.min(x,b)):d;
export function condition(code){
 if(code===0)return 'clear';
 if(code===1||code===2)return 'cloudy';
 if(code===3)return 'overcast';
 if(code===45||code===48)return 'fog';
 if(code>=95)return 'storm';
 if((code>=71&&code<=77)||code===85||code===86)return 'snow';
 if(code>=51&&code<=57)return 'drizzle';
 if(code>=61&&code<=82)return 'rain';
 return 'unknown';
}
export function normalize(data,now){
 const c=data?.current;
 const t=c?.time*1000;
 if(!Number.isFinite(c?.time)||!fresh(t,now)||!Number.isFinite(c.temperature_2m)||Math.abs(c.temperature_2m)>80||
    !Number.isFinite(data.latitude)||!Number.isFinite(data.longitude)||Math.abs(data.latitude-43.1)>.25||Math.abs(data.longitude-131.915)>.35)
   throw Error('weather response');
 const wx=condition(c.weather_code);
 const rate=clamp(c.precipitation,0,180,0)*3600/clamp(c.interval,60,3600,900);
 return {t,tempC:c.temperature_2m,wx,cloud:clamp(c.cloud_cover,0,100,30)/100,
   visibilityM:clamp(c.visibility,10,120000,wx==='fog'?900:18000),windMps:clamp(c.wind_speed_10m,0,80,3),
   windDir:clamp(c.wind_direction_10m,0,360,230),snowDepthM:clamp(c.snow_depth,0,6,0),
   precipMmH:rate,snowMmH:wx==='snow'?rate:0};
}
export function scene(mode,now,observation){
 const dates={day:[7,15,0,45],sunset:[7,15,10,6],night:[7,15,12,15],fog:[5,16,22,10]};
 const ms=mode==='now'?now:Date.UTC(2026,...dates[mode]);
 const live=mode==='now'&&fresh(observation?.t,now);
 const w=live?observation:mode==='fog'?{cloud:.9,visibilityM:1450,wx:'fog',windMps:1.6}:
    {cloud:mode==='now'?.30:.12,visibilityM:mode==='now'?16000:25000,windMps:3};
 const [h,m]=localTime(ms).split(':').map(Number);
 return {ms,hour:h+m/60,w,live,snow:Math.min(.92,Math.sqrt((w.snowDepthM??0)*5)),
   wet:Math.min(.92,Math.sqrt(Math.max(0,(w.precipMmH??0)-(w.snowMmH??0)))*.5+(w.wx==='fog'?.29:0))};
}
// Separate observation time from request time. Never reuse expired conditions.
export function monitor(onChange,{load=fetch,now=Date.now}={}){
 let current=null,pending=null,next=0,failed=false,active=false;
 function value(){return fresh(current?.t,now())?current:null}
 function stop(){active=false;if(pending){pending.abort();pending=null;next=0}}
 async function poll(){
   if(!active||pending||now()<next)return;
   const ctrl=new AbortController();pending=ctrl;next=now()+every;
   const timeout=setTimeout(()=>ctrl.abort(),8000);
   try{
     const r=await load(url,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
     if(!r.ok)throw Error('HTTP');
     const data=normalize(await r.json(),now());
     if(pending===ctrl){current=data;failed=false}
   }catch{if(pending===ctrl)failed=true}
   finally{clearTimeout(timeout);if(pending===ctrl){pending=null;onChange()}}
 }
 return {start(){active=true;return poll()},poll,stop,value,failed:()=>failed,retry(){next=0;return poll()}};
}
