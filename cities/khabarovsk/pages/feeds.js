export const feeds = {
  weather: {url:'https://api.open-meteo.com/v1/forecast?latitude=48.48&longitude=135.07&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,cloud_cover,precipitation,visibility,snow_depth&wind_speed_unit=ms&timeformat=unixtime', every:600000, ttl:2700000},
  air: {url:'https://living-city-khv-air.springymink16.chatgpt.site/air.json',every:180000,ttl:210000},
  river: {url:'https://ais.openwaters.io/v1/vessels?bbox=48.325,134.955,48.599,135.17&max_age=15m&kind=vessel',every:60000,ttl:900000}
};
export const fresh = (t,ttl,now=Date.now())=>Number.isFinite(t)&&now-t<=ttl&&t<=now+30000;
const inMap=p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&p.lat>=48.325&&p.lat<=48.599&&p.lon>=134.955&&p.lon<=135.239;
export function skyText(code){
  if(code===0)return 'Ясно';
  if(code===1)return 'Малооблачно';
  if(code===2)return 'Переменная облачность';
  if(code===3)return 'Пасмурно';
  if(code===45||code===48)return 'Туман';
  if(code>=95)return 'Гроза';
  if((code>=71&&code<=77)||code===85||code===86)return 'Снег';
  if(code>=51&&code<=57)return 'Морось';
  if(code>=61&&code<=82)return 'Дождь';
  return 'Нет описания';
}
export function normalize(kind,d,now=Date.now()){
  const ttl=feeds[kind].ttl;
  if(kind==='weather'){
    const c=d.current;
    if(!c||!Number.isFinite(c.temperature_2m)||!fresh(c.time*1000,ttl,now))throw Error('weather');
    const rate=(c.precipitation??0)*3600/(c.interval||900);
    const text=skyText(c.weather_code);
    return {t:c.time*1000,tempC:c.temperature_2m,text,cloud:(c.cloud_cover??25)/100,
      windMps:c.wind_speed_10m,windDir:c.wind_direction_10m,visibilityM:c.visibility,
      snowDepthM:c.snow_depth??0,precipMmH:rate,snowMmH:text==='Снег'?rate:0,wx:text==='Туман'?'fog':''};
  }
  if(kind==='air'){
    if(!Array.isArray(d.flights)||!fresh(d.time,ttl,now))throw Error('air');
    const rows=d.flights.filter(a=>inMap(a)&&fresh(a.t,ttl,now)&&Number.isFinite(a.alt)&&/^[A-Z]{3}\d{1,4}[A-Z]?$/.test(a.flight))
      .map(a=>({...a,id:'a'+a.flight,name:a.flight,model:'narrow'}));
    return {t:d.time,rows};
  }
  if(d.type!=='FeatureCollection'||!Array.isArray(d.features))throw Error('river');
  const rows=[];
  for(const f of d.features){
    const p=f?.properties,[lon,lat]=f?.geometry?.coordinates||[];
    if(!p||!inMap({lon,lat})||(p.kind&&p.kind!=='vessel'))continue;
    const t=typeof p.seen==='number'?(p.seen<1e12?p.seen*1000:p.seen):Date.parse(p.seen);
    if(!fresh(t,ttl,now)||!/^\d{9}$/.test(String(p.mmsi??f.id))||[35,55].includes(p.type))continue;
    const type=p.type||0;
    const model=type>=60&&type<70?'ferry':type>=70&&type<80?'container':type>=80&&type<90?'tanker':type===52?'tug':'boat';
    const name=type>=60&&p.name?String(p.name).trim().slice(0,32):model==='tug'?'Буксир':'Судно';
    rows.push({id:'s'+(p.mmsi??f.id),name,lat,lon,t,model,heading:p.heading<360?p.heading:p.cog,source:String(p.source||'Open Waters')});
  }
  return {t:now,rows,credit:d.attribution||{}};
}
export function subscribe(kind,receive){
  const cfg=feeds[kind];let next=0,pending=false;
  async function poll(){
    if(pending||document.hidden||Date.now()<next)return;
    pending=true;
    try{
      const r=await fetch(cfg.url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(16000)});
      if(!r.ok)throw Error('HTTP '+r.status);
      const data=normalize(kind,await r.json());
      next=kind==='air'?Math.max(Date.now()+30000,data.t+cfg.every+2000):Date.now()+cfg.every;
      receive(data);
    }catch{
      next=Date.now()+Math.min(180000,cfg.every);
      receive(null);
    }finally{pending=false}
  }
  document.addEventListener('visibilitychange',poll);
  setInterval(poll,5000);
  poll();
}
