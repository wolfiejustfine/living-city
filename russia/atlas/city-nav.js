// Only the fixed Open-Meteo endpoint is eligible for sharing. No location or credentials.
;(()=>{
 const original=window.fetch.bind(window), pending=new Map(),memory=new Map();
 // Only definitive disposal cancels pending requests. BFCache can resume them.
 const lifetime=new AbortController();
 globalThis.addEventListener?.('pagehide',e=>{
  if(!e.persisted){lifetime.abort();pending.clear();memory.clear()}
 });
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const get=k=>{try{return JSON.parse(localStorage.getItem(k))||memory.get(k)}catch{return memory.get(k)}};
 const save=(k,v)=>{memory.set(k,v);try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const packet=x=>new Response(x,{headers:{'Content-Type':'application/json'}});
 function valid(raw,url){
  const d=JSON.parse(raw),q=url.searchParams;
  if(q.has('hourly')){
   const lats=q.get('latitude').split(','),lons=q.get('longitude').split(',');
   if(!Array.isArray(d)||d.length!==lats.length||!d.every((r,i)=>{
    const h=r.hourly,ts=h.time[0]*1000;
    return (r.location_id??0)===i && Math.abs(r.latitude-lats[i])<=.6 && Math.abs(r.longitude-lons[i])<=1 &&
      Number.isFinite(ts)&&ts>Date.now()-4200000&&ts<=Date.now()+60000&&ts===d[0].hourly.time[0]*1000&&
      ['cloud_cover','wind_speed_850hPa','wind_direction_850hPa'].every((k,j)=>Number.isFinite(h[k][0])&&h[k][0]>=0&&h[k][0]<=[100,200,360][j])
   }))throw Error('Invalid GFS');
  }else{
   const c=d.current,t=c.time*1000;
   if(!Number.isFinite(c.time)||t>Date.now()+30000||t<=Date.now()-2700000||
    !(Math.abs(d.latitude-q.get('latitude'))<=.1&&Math.abs(d.longitude-q.get('longitude'))<=.14)||
    !q.get('current').split(',').every(k=>Number.isFinite(c[k]))||Math.abs(c.temperature_2m)>80||
    c.cloud_cover<0||c.cloud_cover>100||c.wind_speed_10m<0||c.wind_direction_10m<0||c.wind_direction_10m>360||
    c.precipitation<0||c.snow_depth<0||c.visibility<0||d.current_units?.wind_speed_10m!=='m/s')throw Error('Invalid model');
  }
  return raw
 }
 async function request(url){
  const key='lc14.wx.'+url.href, hourly=url.searchParams.has('hourly'),ttl=hourly?3600000:600000;
  const old=get(key);
  if(old?.until>Date.now())throw Error('Weather cooldown');
  if(old?.at<=Date.now()&&Date.now()-old.at<ttl)try{return valid(old.raw,url)}catch{}
  for(let n=0;n<2;n++){
   if(lifetime.signal.aborted)throw lifetime.signal.reason;
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),hourly?9500:3100);
   try{
    const r=await original(url.href,{credentials:'omit',referrerPolicy:'no-referrer',signal:globalThis.AbortSignal?.any?.([ctrl.signal,lifetime.signal])??ctrl.signal,cache:'no-store',redirect:'error'});
    if(!r.ok){
     const retry=r.headers.get('Retry-After');
     if(r.status===429||retry){
      const seconds=retry&&(/^\d+$/.test(retry)?+retry:(Date.parse(retry)-Date.now())/1000);
      save(key,{until:Date.now()+Math.max(60,seconds||600)*1000});
     }
     throw Object.assign(Error('Weather '+r.status),{stop:r.status<500||!!retry})
    }
    const raw=valid(await r.text(),url);
    save(key,{at:Date.now(),raw});return raw
   }catch(e){
    if(lifetime.signal.aborted)throw e;
    if(n||e.stop){if(!(get(key)?.until>Date.now()))save(key,{until:Date.now()+60000});throw e}
   }finally{clearTimeout(timer)}
   await sleep(550+Math.random()*180)
  }
 }
 window.fetch=async (input,opts={})=>{
  const u=new URL(input instanceof Request?input.url:input,location.href);
  if(document.querySelector('meta[name=lc-static]')&&u.origin!==location.origin)throw Error('Static preview');
  if(u.origin!=='https://api.open-meteo.com'||u.pathname!=='/v1/forecast'){
   // Let the browser cancel outstanding tile reads when a user leaves mid-load.
   if(u.origin===location.origin && u.pathname.endsWith('.bin') && !opts.keepalive && typeof AbortSignal!=='undefined' && AbortSignal.any){
    const signal=opts.signal || (input instanceof Request && input.signal);
    return original(input,{...opts,signal:signal?AbortSignal.any([signal,lifetime.signal]):lifetime.signal})
   }
   return original(input,opts)
  }
  const signal=opts.signal;
  if(signal?.aborted)throw signal.reason;
  const k=u.href;
  if(!pending.has(k))pending.set(k,request(u).finally(()=>pending.delete(k)));
  const body=await pending.get(k);
  if(signal?.aborted)throw signal.reason;
  return packet(body)
 };
})();

(()=>{
// WGS84 Albers parameters follow geo.py. Antimeridian wraps around 100° E.
const albers=(function(){
 const rad=Math.PI/180,e=Math.sqrt(0.0066943799901413165),a=6378.137;
 const q=s=>(1-e*e)*(s/(1-e*e*s*s)-Math.log((1-e*s)/(1+e*s))/(2*e));
 const m2=s=>(1-s*s)/(1-e*e*s*s);
 const u=Math.sin(52*rad),v=Math.sin(66*rad),n=(m2(u)-m2(v))/(q(v)-q(u)),C=m2(u)+n*q(u);
 const rho=lat=>a*Math.sqrt(C-n*q(Math.sin(lat*rad)))/n,y0=rho(60);
 return (lon,lat,center)=>{
  const theta=n*((lon-100+540)%360-180)*rad,r=rho(lat);
  return [r*Math.sin(theta)-center[0],y0-r*Math.cos(theta)-center[1]]
 }
})();
function normalized(s){
 return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zа-я0-9]/g,'')
}
function register(raw,center){
 if(raw.version!==1||!Array.isArray(raw.cities)||!raw.cities.length)throw Error('Invalid catalog');
 const seen=new Set(),zones=new Set();
 const valid=x=>typeof x==='string'&&x.trim().length>0;
 const localized=x=>x&&valid(x.ru)&&valid(x.en);
 return raw.cities.map((c,i)=>{
  const bad=k=>{throw Error('cities.json ['+i+'] '+c.id+' – '+k)};
  if(!valid(c.id)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.id)||c.id==='tour'||seen.has(c.id))bad('id');
  seen.add(c.id);
  if(!localized(c.name)||!localized(c.region)||c.description&&!localized(c.description)||c.area&&!localized(c.area))bad('ru/en');
  if(!Number.isFinite(c.lon)||Math.abs(c.lon)>180||!Number.isFinite(c.lat)||c.lat<40||c.lat>83)bad('lon/lat');
  if(!valid(c.tz))bad('tz');
  if(!zones.has(c.tz)){new Intl.DateTimeFormat('ru',{timeZone:c.tz});zones.add(c.tz)}
  if(!['live','building'].includes(c.status))bad('status');
  if(c.localOnly){
   if(c.localOnly!==true||c.remoteOnly||c.status==='live'&&c.url!=='/living-city/'+c.id+'/'||c.status==='building'&&c.url)bad('local preview')
  }else if(c.status==='live'&&(!valid(c.url)||new URL(c.url).protocol!=='https:'))bad('https URL');
  if(c.tour&&!/^[a-zA-Z0-9_-]+$/.test(c.tour))bad('tour');
  if(c.cover&&!/^data\/[a-z0-9_-]+\.(jpg|webp|png)$/.test(c.cover))bad('cover');
  if(c.viewBox&&(!Array.isArray(c.viewBox)||c.viewBox.length!==4||!c.viewBox.every(Number.isFinite)||c.viewBox[2]<=0||c.viewBox[3]<=0))bad('viewBox');
  if(c.aliases&&(!Array.isArray(c.aliases)||!c.aliases.every(valid)))bad('aliases');
  const xy=albers(c.lon,c.lat,center);
  if(Math.abs(xy[0])>4100||Math.abs(xy[1])>2300)bad('outside atlas');
  const keys=[c.name.ru,c.name.en,c.id,...(c.aliases||[]),c.region.ru,c.region.en,c.area?.ru||'',c.area?.en||''].map(normalized);
  return {...c,keys,xy}
 })
}
// Stable locale order is independent of the current query or viewport.
const orders=new WeakMap();
function ranked(ids,cities,query,lang,status='all'){
 let langs=orders.get(cities);
 if(!langs){langs=new Map();orders.set(cities,langs)}
 let order=langs.get(lang);
 if(!order){
  const collator=new Intl.Collator(lang);
  order=cities.map((_,i)=>i).sort((a,b)=>collator.compare(cities[a].name[lang],cities[b].name[lang]));
  langs.set(lang,order)
 }
 const term=normalized(query),scope=ids.length===cities.length?null:new Set(ids);
 const exact=[],prefix=[],rest=[];
 for(const i of order){
  const c=cities[i];
  if(scope&&!scope.has(i)||status!=='all'&&status!==c.status)continue;
  const k=c.keys;
  if(!term||k[0]===term||k[1]===term||k[2]===term)exact.push(i);
  else if(k[0].startsWith(term)||k[1].startsWith(term)||k[2].startsWith(term))prefix.push(i);
  else if(k.some(key=>key.includes(term)))rest.push(i)
 }
 return exact.concat(prefix,rest)
}
function groups(points,radius,w,h,chosen){
 // Place the selected point first. A screen-space spatial hash limits comparisons.
 const grid=new Map(),sets=[],key=(x,y)=>x*100000+y;
 function insert(i){
  const [x,y]=points[i];if(x<0||y<0||x>w||y>h)return;
  const gx=Math.floor(x/radius),gy=Math.floor(y/radius);
  let nearest=null,best=radius**2;
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   const cell=grid.get(key(gx+dx,gy+dy));if(!cell)continue;
   for(const g of cell){
   const d=(g.anchorX-x)**2+(g.anchorY-y)**2;
   if(d<best){nearest=g;best=d}}
  }
  if(nearest){
   nearest.ids.push(i);
   if(nearest.ids[0]!==chosen){nearest.x+=(x-nearest.x)/nearest.ids.length;nearest.y+=(y-nearest.y)/nearest.ids.length}
  }else{
   const group={x,y,anchorX:x,anchorY:y,ids:[i]};sets.push(group);const hash=key(gx,gy);if(!grid.has(hash))grid.set(hash,[]);grid.get(hash).push(group)
  }
 }
 if(chosen>=0)insert(chosen);
 for(let i=0;i<points.length;i++)if(i!==chosen)insert(i);
 return sets
}
// Great-circle distances use the geographic coordinates, never the projected pin offsets.
function distanceKm(a,b){
 const rad=Math.PI/180;
 const dLat=(b.lat-a.lat)*rad;
 let lon=b.lon-a.lon;
 if(lon>180)lon-=360;
 if(lon< -180)lon+=360;
 const h=Math.sin(dLat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(lon*rad/2)**2;
 return 2*6371.0088*Math.asin(Math.sqrt(Math.min(1,h)))
}
function nearbyCities(cities,origin,radius){
 const seen=new Set([origin.id]),matches=[];
 let nearest=null;
 cities.forEach((city,i)=>{
  if(city.status!=='live'||!city.url||seen.has(city.id))return;
  seen.add(city.id);
  const km=distanceKm(origin,city);
  if(km<=radius)matches.push({i,km});
  else if(!nearest||km<nearest.km)nearest={i,km}
 });
 matches.sort((a,b)=>a.km-b.km);
 return {matches,nearest:matches.length?null:nearest}
}
function destination(c,lang,tour=false){
 if(c.localOnly||c.status!=='live'||(tour&&!c.tour))return null;
 const u=new URL(c.url);u.searchParams.set('lang',lang);
 if(tour){u.searchParams.set('tour',c.tour);u.searchParams.set('stop','1')}
 return u.href
}
if(typeof module!=='undefined'&&module.exports)module.exports={register,ranked,groups,destination,albers,distanceKm,nearbyCities};

// Mode is chosen at build time. Public URLs in the catalog stay canonical.
function cityLink(city,lang,tour,localRoot){
 if(city.localOnly){
  if(!localRoot||city.status!=='live'||city.url!=='/living-city/'+city.id+'/'||tour&&!city.tour)return null;
  const url=new URL('.'+city.url,localRoot);
  url.searchParams.set('lang',lang);
  if(tour){url.searchParams.set('tour',city.tour);url.searchParams.set('stop','1')}
  return url.href
 }
 const href=destination(city,lang,tour);
 if(!href||!localRoot||city.remoteOnly)return href;
 const url=new URL(href);
 if(url.origin!=='https://wolfiejustfine.github.io'||!url.pathname.startsWith('/living-city/'))return href;
 return new URL('.'+url.pathname+url.search+url.hash,localRoot).href
}
function atlasLink(base,id,lang){
 const url=new URL('./',base);
 url.searchParams.set('lang',lang);
 url.hash=id;
 return url.href
}
function backLanguage(){
 try{
  const lang=sessionStorage.getItem('lc.choice');
  if(['ru','en'].includes(lang))return lang
 }catch{}
}
function saveLanguage(lang){
 try{sessionStorage.setItem('lc.choice',lang)}catch{}
 try{localStorage.setItem('living-city.language',lang);localStorage.setItem('atlas.lang',lang)}catch{}
}

// Carry an opaque key only on a same-origin transition. Keep public hrefs clean.
// A bounded fragment fallback works when Web Storage throws (never sent to HTTP).
function packView(state){
 const json=JSON.stringify(state);
 if(json.length>64000)return '';
 try{
  const key='lc7.'+crypto.getRandomValues(new Uint32Array(4)).join('-');
  const ids=JSON.parse(sessionStorage.getItem('lc7.keys')||'[]').filter(k=>/^lc7\.[\d-]+$/.test(k));
  while(ids.length>=16)sessionStorage.removeItem(ids.shift());
  sessionStorage.setItem(key,json);sessionStorage.setItem('lc7.keys',JSON.stringify([...ids,key]));
  return key
 }catch{
  const blob=encodeURIComponent(json);
  return blob.length<16000?'v7.'+blob:''
 }
}
function unpackView(token){
 try{
  if(!token||token.length>16004)return;
  const json=/^lc7\.[\d-]{1,48}$/.test(token)?sessionStorage.getItem(token):token.startsWith('v7.')?decodeURIComponent(token.slice(3)):null;
  if(json&&json.length<=64000)return JSON.parse(json)
 }catch{}
}
function carryView(event,link,token){
 if(!link||!token||event.defaultPrevented||event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const target=new URL(link.href);
 if(target.origin!==location.origin||!/^https?:$/.test(target.protocol))return;
 target.hash=target.hash+'~'+token;
 event.preventDefault();location.assign(target.href)
}
function takeView(){
 const u=new URL(location.href),at=u.hash.indexOf('~');
 if(at<0)return '';
 const token=u.hash.slice(at+1);u.hash=u.hash.slice(1,at);
 try{history.replaceState(history.state,'',u)}catch{}
 return token
}

// Fixed-pitch scrolling. Only visible rows, three neighbours either side and
// (when needed) the active keyboard row exist. Recycling never rebinds focus.
function windowList(box,pitch,create,bind){
 const pool=[],root=box.getRootNode();
 let items=[],revision='',first=-1,last=-1,spare=-1;
 function paint(force=false){
  if(!box.getClientRects().length)return;
  const top=box.scrollTop,begin=Math.max(0,Math.floor(top/pitch)-3);
  const end=Math.min(items.length,begin+39,Math.max(box.id==='list'?9:6,Math.ceil((top+box.clientHeight)/pitch)+3));
  const active=root.activeElement,focused=box.contains(active)?items.indexOf(active.record):-1;
  const extra=focused>=0&&(focused<begin||focused>=end)?focused:-1;
  if(!force&&first===begin&&last===end&&extra===spare)return;
  first=begin;last=end;spare=extra;
  const slots=[];
  if(extra>=0&&extra<begin)slots.push(extra);
  for(let i=begin;i<end;i++)slots.push(i);
  if(extra>=end)slots.push(extra);
  const wanted=new Set(slots.map(i=>items[i])),keep=new Map(),free=[];
  for(const node of Array.from(box.children)){
   if(wanted.has(node.record))keep.set(node.record,node);
   else{node.remove();free.push(node)}
  }
  let cursor=box.firstElementChild;
  for(const index of slots){
   const item=items[index],node=keep.get(item)||free.pop()||pool.pop()||create();
   if(node.record!==item||node.revision!==revision){
    node.record=item;node.revision=revision;bind(node,item)
   }
   if(node.rowIndex7!==index){
    node.rowIndex7=index;node.style.top=index*pitch+'px';node.setAttribute('aria-posinset',index+1)
   }
   node.setAttribute('aria-setsize',items.length);
   if(cursor===node)cursor=cursor.nextElementSibling;
   else box.insertBefore(node,cursor)
  }
  pool.push(...free);
  if(focused>=0&&root.activeElement!==active)active.focus({preventScroll:true})
 }
 function set(next,rev,top=0){
  items=next;revision=rev;
  // A dialog sizes itself from its contents. Restored offsets also need the
  // new scroll range first, otherwise the browser clamps them to the old one.
  const extent=pitch*items.length+'px',early=top!==0||box.id==='list';
  if(early)box.style.setProperty('--extent',extent);
  if(box.scrollTop!==top)box.scrollTop=top;
  paint(true);
  if(!early)box.style.setProperty('--extent',extent)
 }
 function focus(index){
  if(index<0||index>=items.length)return;
  const y=index*pitch;
  if(y<box.scrollTop)box.scrollTop=y;
  else if(y+pitch>box.scrollTop+box.clientHeight)box.scrollTop=y+pitch-box.clientHeight;
  paint(true);
  Array.from(box.children).find(row=>row.rowIndex7===index)?.focus({preventScroll:true})
 }
 function step(e,previous){
  const node=root.activeElement,index=box.contains(node)?node.rowIndex7:-1;
  if(index<0&&!['ArrowDown','ArrowUp'].includes(e.key))return;
  const page=Math.max(1,Math.floor(box.clientHeight/pitch));
  const next={ArrowDown:index+1,ArrowUp:index-1,PageUp:Math.max(0,index-page),PageDown:index+page,Home:0,End:items.length-1}[e.key];
  if(!Number.isInteger(next))return;
  e.preventDefault();e.stopPropagation();
  if(next<0)previous.focus();else focus(Math.min(next,items.length-1))
 }
 const onScroll=()=>paint(),observer=new ResizeObserver(onScroll);
 box.addEventListener('scroll',onScroll,{passive:true});
 observer.observe(box);
 function dispose(){
  observer.disconnect();box.removeEventListener('scroll',onScroll);
  pool.length=0;items=[];
 }
 return {set,focus,step,dispose}
}

// Isolated UI so page-wide button/dialog selectors cannot bind to our controls.
const loader=document.currentScript, id=loader.dataset.city;
const atlasBase=new URL('./',loader.src), siteBase=new URL('../',atlasBase);
// Only retire the city canvas on definitive disposal. History snapshots keep their context.
const observers=[];
addEventListener('pagehide',e=>{
 if(e.persisted)return;
 for(const o of observers)o.disconnect();
 observers.length=0;
 for(const c of document.querySelectorAll('canvas')){
  if(c.id==='city'&&document.querySelector('#boot[hidden]'))c.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
  c.width=c.height=1
 }
});
let transit=takeView();
try{
 if(!transit)transit=window.navigation?.currentEntry?.getState()?.lc7||history.state?.lc7||'';
 if(transit&&unpackView(transit)?.version===7){
  history.replaceState({...history.state,lc7:transit},'');
  window.navigation?.updateCurrentEntry({state:{lc7:transit}})
 }else transit=''
}catch{}
const catalog={"version":1,"cities":[{"id":"kaliningrad","name":{"ru":"Калининград","en":"Kaliningrad"},"region":{"ru":"Калининградская область","en":"Kaliningrad Oblast"},"area":{"ru":"Балтика","en":"Baltic"},"lon":20.5101,"lat":54.7104,"tz":"Europe/Kaliningrad","status":"live","url":"https://wolfiejustfine.github.io/living-city/kaliningrad/","tour":"pregolya","description":{"ru":"10 остановок вдоль Преголи от Рыбной деревни до порта.","en":"10 stops along the Pregolya, from the Fishing Village to the port."},"cover":"data/kaliningrad.jpg","viewBox":[397,82,690,451],"aliases":[],"regionId":"KGD","stops":10},{"id":"anapa","name":{"ru":"Анапа","en":"Anapa"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Черноморское побережье","en":"Black Sea coast"},"lon":37.3167,"lat":44.895,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/anapa/","tour":"coast","description":{"ru":"8 остановок от маяка на высоком берегу до песчаных пляжей Анапской бухты.","en":"8 stops from the clifftop lighthouse to the sandy beaches of Anapa Bay."},"cover":"data/anapa.jpg","viewBox":[397,82,690,451],"aliases":[],"regionId":"KDA","stops":8},{"id":"gelendzhik","name":{"ru":"Геленджик","en":"Gelendzhik"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Черноморское побережье","en":"Black Sea coast"},"lon":38.047,"lat":44.575,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/gelendzhik/","tour":"bay","description":{"ru":"10 остановок от Геленджикской бухты до Маркотхского хребта.","en":"10 stops from Gelendzhik Bay to the Markotkh Ridge."},"cover":"data/gelendzhik.jpg","viewBox":[64,102,1010,207],"aliases":["gelendjik","gelendzhyk","gelendzhick"],"regionId":"KDA","stops":10,"scene":{"id":"sail","stop":1,"name":{"ru":"Яхта в бухте","en":"Yacht in the bay"}}},{"id":"tuapse","name":{"ru":"Туапсе","en":"Tuapse"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Черноморское побережье","en":"Black Sea coast"},"lon":39.076,"lat":44.108,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/tuapse/","tour":"coast","description":{"ru":"8 остановок от железнодорожного вокзала до скалы Киселёва.","en":"8 stops from the railway station to Kiselyov Rock."},"cover":"data/tuapse.jpg","viewBox":[46,105,1020,390],"aliases":["tuapsé"],"regionId":"KDA","stops":8,"scene":{"id":"train","stop":1,"name":{"ru":"Поезд у вокзала","en":"Train at the station"}}},{"id":"khabarovsk","name":{"ru":"Хабаровск","en":"Khabarovsk"},"region":{"ru":"Хабаровский край","en":"Khabarovsk Krai"},"area":{"ru":"Дальний Восток","en":"Russian Far East"},"lon":135.0719,"lat":48.4802,"tz":"Asia/Vladivostok","status":"live","url":"https://wolfiejustfine.github.io/living-city/","tour":"amur","description":{"ru":"10 остановок от моста через Амур до городских прудов.","en":"10 stops from the Amur Bridge to the city ponds."},"cover":"data/khabarovsk.jpg","viewBox":[0,0,1200,424],"aliases":["habarovsk"],"regionId":"KHA","stops":10,"scene":{"id":"ferry","stop":7,"name":{"ru":"Речной трамвай","en":"River tram"}}},{"id":"vladivostok","name":{"ru":"Владивосток","en":"Vladivostok"},"region":{"ru":"Приморский край","en":"Primorsky Krai"},"area":{"ru":"Дальний Восток","en":"Russian Far East"},"lon":131.8855,"lat":43.1155,"tz":"Asia/Vladivostok","status":"live","url":"https://wolfiejustfine.github.io/living-city/vladivostok/","tour":"bridges","description":{"ru":"8 остановок от железнодорожного вокзала через бухту Золотой Рог до острова Русский.","en":"8 stops from the railway station across Golden Horn Bay to Russky Island."},"cover":"data/vladivostok.jpg","viewBox":[0,0,1200,630],"aliases":["владик"],"regionId":"PRI","stops":8},{"id":"krasnodar","name":{"ru":"Краснодар","en":"Krasnodar"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Кубань","en":"Kuban"},"tz":"Europe/Moscow","status":"live","viewBox":[0,0,1200,630],"url":"https://wolfiejustfine.github.io/living-city/krasnodar/","tour":"kuban","lon":39.002,"lat":45.036,"aliases":["Екатеринодар","Yekaterinodar","Ekaterinodar"],"description":{"ru":"10 остановок от вокзала Краснодар-1 через центр города до стадиона.","en":"10 stops from Krasnodar-1 station through the city centre to the stadium."},"cover":"data/krasnodar.jpg","regionId":"KDA","stops":10},{"id":"novorossiysk","name":{"ru":"Новороссийск","en":"Novorossiysk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Черноморское побережье","en":"Black Sea coast"},"tz":"Europe/Moscow","status":"live","viewBox":[0,0,1200,630],"url":"https://wolfiejustfine.github.io/living-city/novorossiysk/","lon":37.816,"lat":44.708,"aliases":["Новоросс","Новорос","Novorossiisk","Novorossijsk","Цемесская бухта","Tsemess Bay"],"description":{"ru":"«Город у Цемесской бухты» · 14 остановок от морского порта до Малой земли и горного хребта.","en":"A city on Tsemess Bay · 14 stops from the seaport to Malaya Zemlya and the mountain ridge."},"cover":"data/novorossiysk.jpg","regionId":"KDA","tour":"bay","stops":14},{"id":"sochi","name":{"ru":"Сочи","en":"Sochi"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Черноморское побережье","en":"Black Sea coast"},"tz":"Europe/Moscow","status":"live","viewBox":[0,0,1200,630],"url":"https://wolfiejustfine.github.io/living-city/sochi/","lon":39.739,"lat":43.593,"aliases":["Сочи центр","Sochi Central","Морской вокзал Сочи","Вокзал Сочи","Sochi station","Порт Сочи","Sochi seaport","Вилла Надежда","Villa Nadezhda","Между морем и горами","Between Sea and Mountains"],"description":{"ru":"«Между морем и горами» · 16 глав о центре Сочи. От морского вокзала через железнодорожный мост к вилле «Надежда» и ночной гавани.","en":"Between Sea and Mountains · 16 chapters in central Sochi. From the Marine Terminal across the railway bridge to Villa Nadezhda and the harbour at night."},"cover":"data/sochi.jpg","regionId":"KDA","tour":"sochi","stops":16},{"id":"yeysk","name":{"ru":"Ейск","en":"Yeysk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Азовское побережье","en":"Sea of Azov"},"lon":38.276,"lat":46.712,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/yeysk/","aliases":["Ейская коса","Yeysk Spit","Yeisk","Eisk","Ейский лиман","Yeysk Estuary","Азовское море","Таганрогский залив","Taganrog Bay","Гостиный двор","Gostiny Dvor","Вокзал Ейск","Yeysk station","Между заливом и лиманом","Between the Bay and the Estuary"],"description":{"ru":"«Между заливом и лиманом» · 12 глав. От вокзала и Гостиного двора к порту и косе. В финале — закат над Таганрогским заливом.","en":"Between the Bay and the Estuary · 12 chapters from the station and Gostiny Dvor to the port and spit, ending at sunset over Taganrog Bay."},"cover":"data/yeysk.jpg","regionId":"KDA","tour":"yeysk","stops":12,"scene":{"id":"train","stop":2,"name":{"ru":"Прибытие поезда","en":"Arriving by train"}}},{"id":"armavir","name":{"ru":"Армавир","en":"Armavir"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Кубань и Уруп","en":"Kuban and Urup"},"lon":41.13,"lat":44.99,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/armavir/","aliases":["Армавир-Ростовский","Armavir-Rostovsky","Армавир-Туапсинский","Armavir-Tuapsinsky","Уруп","Urup","Устье Урупа","Кубань","Kuban","Вокзал Армавир","Успенская армянская церковь","От двух рек к двум вокзалам","From two rivers to two stations"],"description":{"ru":"«От двух рек к двум вокзалам» · 13 остановок. От слияния Урупа и Кубани через старые кварталы и площадь к перронам обеих станций.","en":"From two rivers to two stations · 13 stops from the confluence of the Urup and Kuban through the old town to the two railway stations."},"cover":"data/armavir.jpg","regionId":"KDA","tour":"armavir","stops":13,"scene":{"id":"train","stop":10,"name":{"ru":"Армавир-Ростовский","en":"Armavir-Rostovsky"}}},{"id":"goryachy-klyuch","name":{"ru":"Горячий Ключ","en":"Goryachy Klyuch"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Долина Псекупса","en":"Psekups Valley"},"lon":39.12,"lat":44.635,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/goryachy-klyuch/","aliases":["Горячий ключ","Goryachiy Klyuch","Goryachy Kluch","Goriachii Kliuch","Псекупс","Psekups","Петушок","Petushok","Скала Спасения","Дантово ущелье","Dante Gorge","Курортный парк","Resort Park","Мост Влюблённых","Lovers’ Bridge","Питьевая галерея","Drinking Gallery"],"description":{"ru":"«Псекупс. От скалы до города» · 10 остановок. От Петушка и Дантова ущелья через курортный парк и мост Влюблённых к городским кварталам и вокзалу.","en":"The Psekups. From cliff to town · 10 stops from Petushok Rock and Dante Gorge through the spa park and Lovers’ Bridge to the town centre and station."},"cover":"data/goryachy-klyuch.jpg","regionId":"KDA","tour":"psekups","stops":10,"scene":{"id":"bridge","stop":6,"name":{"ru":"Мост Влюблённых","en":"Lovers’ Bridge"}}},{"id":"temryuk","name":{"ru":"Темрюк","en":"Temryuk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Дельта Кубани","en":"Kuban Delta"},"lon":37.38,"lat":45.29,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/temryuk/","aliases":["Темрюк","Temriuk","Temrjuk","Кубань","Kuban","Миска","Mount Miska","Курчанский лиман","Kurchan Lagoon","Ахтанизовский лиман","Akhtaniz Lagoon","Военная горка","Military Hill","Порт Темрюк","Port of Temryuk","Азовское море","Sea of Azov"],"description":{"ru":"От Кубани до Азовского моря · 15 остановок. Поднимитесь от излучины реки к кратеру Миски, найдите два лимана и сравните вход в порт с устьем Кубани.","en":"From the Kuban to the Sea of Azov · 15 stops. Climb from the river bend to the crater of Mount Miska, spot two lagoons and compare the harbour entrance with the river mouth."},"cover":"data/temryuk.jpg","regionId":"KDA","tour":"delta","stops":15,"scene":{"id":"cranes","stop":13,"name":{"ru":"Портовые краны","en":"Harbour cranes"}}},{"id":"vityazevo","name":{"ru":"Витязево","en":"Vityazevo"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Анапская пересыпь","en":"Anapa Sand Spit"},"lon":37.2792,"lat":45.00159,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/vityazevo/","aliases":["Витязево","Vitiazevo","Vityazevo","Vitjazevo","Паралия","Paralia","Витязевский лиман","Vityazevsky Lagoon","Витязевская коса","Vityazevskaya Spit","Олимпия","Olympia","Анапская пересыпь","Anapa Sand Spit"],"description":{"ru":"Между морем и лиманом · 11 остановок. Пройдите под колоннадой Паралии, найдите горки «Олимпии» и посмотрите, как песчаная коса отделяет Чёрное море от лимана.","en":"Between the Sea and the Lagoon · 11 stops. Pass under the columns of Paralia, spot the slides at Olympia and see how a strip of sand separates the lagoon from the Black Sea."},"cover":"data/vityazevo.jpg","regionId":"KDA","tour":"shores","stops":11,"scene":{"id":"paralia","stop":4,"name":{"ru":"Колоннада Паралии","en":"Paralia colonnade"}}},{"id":"taman","name":{"ru":"Тамань","en":"Taman"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Таманский залив","en":"Taman Bay"},"lon":36.7191326,"lat":45.2158646,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/taman/","aliases":["Тамань","Taman","Таманский залив","Taman Bay","Атамань","Ataman","Гермонасса","Hermonassa","Germonassa","Тмутаракань","Tmutarakan","Дом Лермонтова","Lermontov House"],"description":{"ru":"Вдоль залива · 13 остановок. Рассмотрите с воды береговые обрывы, спуститесь к причалам и загляните в раскопы Гермонассы. В Атамани найдите хату атамана.","en":"Along the Bay · 13 stops. See the cliffs from the water, follow the waterfront to the piers and look into the excavations at Hermonassa. Find the ataman’s cottage in Ataman."},"cover":"data/taman.jpg","regionId":"KDA","tour":"bay","stops":13,"scene":{"id":"hermonassa","stop":10,"name":{"ru":"Гермонасса","en":"Hermonassa"}}},{"id":"abrau","name":{"ru":"Абрау-Дюрсо","en":"Abrau-Durso"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Озеро Абрау и Чёрное море","en":"Lake Abrau and the Black Sea"},"lon":37.6018692,"lat":44.7017651,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/abrau/","aliases":["Абрау-Дюрсо","Абрау Дюрсо","Абрау","Дюрсо","Abrau-Durso","Abrau Durso","Abrau-Dyurso","Abrau","Durso","Озеро Абрау","Lake Abrau","Поющие фонтаны","Singing fountains","Малый Лиман","Maly Liman","Дом шампанистов","Храм Ксении"],"description":{"ru":"От озера к морю · 12 остановок. Начните у воды, полюбуйтесь фонтанами и проследите, как ряды винограда огибают холмы. За перевалом откроется пляж Дюрсо.","en":"Lake to Sea · 12 stops. Start on the lakeshore, see the fountains from the water and follow rows of vines around the hills. Beyond the ridge lies Durso Beach."},"cover":"data/abrau.jpg","regionId":"KDA","tour":"lake","stops":12,"scene":{"id":"fountain","stop":5,"name":{"ru":"Поющие фонтаны","en":"Singing fountains"}}},{"id":"polyana","name":{"ru":"Красная Поляна","en":"Krasnaya Polyana"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Долина Мзымты и склоны Аибги","en":"Mzymta Valley and the Aibga slopes"},"lon":40.2069574,"lat":43.6779574,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/polyana/","aliases":["Красная Поляна","Krasnaya Polyana","Krasnaia Poliana","Эсто-Садок","Эстосадок","Esto-Sadok","Estosadok","Мзымта","Mzymta","Канатная дорога","Gondola lift","Роза Хутор","Rosa Khutor","Аибга","Aibga","Поляна 960","Таммсааре"],"description":{"ru":"От реки к вершинам · 12 остановок. Пройдите от старых улиц Красной Поляны к Мзымте, поднимитесь в кабине над лесом и взгляните на долину со склона Аибги.","en":"River to Ridge · 12 stops. Follow the old streets of Krasnaya Polyana to the Mzymta, ride a gondola over the forest and look back at the valley from the slopes of Aibga."},"cover":"data/polyana.jpg","regionId":"KDA","tour":"valley","stops":12,"scene":{"id":"lift","stop":8,"name":{"ru":"Канатная дорога","en":"Gondola lift"}}},{"id":"arkhipo-osipovka","name":{"ru":"Архипо-Осиповка","en":"Arkhipo-Osipovka"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Между Вуланом и Тешебсом","en":"The Vulan and the Teshebs"},"lon":38.533611,"lat":44.3703184,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/arkhipo-osipovka/","aliases":["Архипо-Осиповка","Arkhipo-Osipovka","Устье Вулана","Vulan estuary","Маяк на мысе","Headland light","Музей космонавтики","Space Museum","Памятный крест","Memorial cross","Мельница у укрепления","Mill by the fort","Никольский храм","St Nicholas Church","Устье Тешебса","Mouth of the Teshebs"],"description":{"ru":"Два устья · 8 остановок. Посмотри, как море вырезало в берегу небольшую дугу. Пляж между Вуланом и Тешебсом занимает лишь часть этой дуги. Дома уходят по долине далеко в горы.","en":"Two river mouths · 8 stops. Trace the small arc of the bay. The beach between the Vulan and the Teshebs takes up just part of it. Houses trail far inland along the valley."},"cover":"data/arkhipo-osipovka.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"mill","stop":6,"name":{"ru":"Мельница у укрепления","en":"Mill by the fort"}}},{"id":"kabardinka","name":{"ru":"Кабардинка","en":"Kabardinka"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Цемесская бухта и мыс Дооб","en":"Tsemes Bay and Cape Doob"},"lon":37.9395292,"lat":44.6515718,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/kabardinka/","aliases":["Кабардинка","Kabardinka","Приморский бульвар","Primorsky Boulevard","Старый парк","Old Park","Автовокзал","Bus station","Храм Пантелеимона","St Panteleimon Church","Памяти «Адмирала Нахимова»","Admiral Nakhimov memorial","Дообский маяк","Doob Lighthouse","Сухогруз «Рио»","Rio cargo ship"],"description":{"ru":"Вдоль Цемесской бухты · 8 остановок. С этого ракурса хорошо видна дуга набережной. Дома занимают пологий участок у моря и постепенно поднимаются по долине между склонами.","en":"Along Tsemes Bay · 8 stops. Look in from Tsemes Bay and follow the curve of the promenade. Houses occupy a gentle slope at the water's edge and climb inland between the hills."},"cover":"data/kabardinka.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"ship","stop":8,"name":{"ru":"Сухогруз «Рио»","en":"Rio cargo ship"}}},{"id":"dzhubga","name":{"ru":"Джубга","en":"Dzhubga"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Долина Джубги и бухта","en":"Dzhubga valley and bay"},"lon":38.7043664,"lat":44.3170538,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/dzhubga/","aliases":["Джубга","Dzhubga","Долина Джубги","Dzhubga valley","Успенский храм","Dormition Church","Водоём у центра","Water by the centre","Джубгский дольмен","Dzhubga dolmen","Устье Джубги","Mouth of the Dzhubga","Набережная","Promenade","Джубгский маяк","Dzhubga light"],"description":{"ru":"Из долины к морю · 8 остановок. Село и река носят одно имя. Проследи за изгибами русла от холмов до моря. На поворотах особенно хорошо видно, где осталось место для улиц.","en":"From valley to sea · 8 stops. The village and river share a name. Follow the bends from the hills to the sea. At each turn you can see how much space was left for streets."},"cover":"data/dzhubga.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"dolmen","stop":5,"name":{"ru":"Джубгский дольмен","en":"Dzhubga dolmen"}}},{"id":"golubitskaya","name":{"ru":"Голубицкая","en":"Golubitskaya"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Азовское море и Ахтанизовский лиман","en":"Sea of Azov and Akhtanizovsky Lagoon"},"lon":37.2765537,"lat":45.3207387,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/golubitskaya/","aliases":["Голубицкая","Golubitskaya","Темрюкский маяк","Temryuk Lighthouse","Голубицкое озеро","Golubitskoye Lake","Грязевой вулкан","Offshore mud volcano","Азовский пляж","Azov beach","Колесо обозрения","Ferris wheel","Красная улица","Krasnaya Street","Ахтанизовский лиман","Akhtanizovsky Lagoon"],"description":{"ru":"Между морем и лиманом · 8 остановок. Мы смотрим с Азовского моря на станицу. Перед первым рядом домов тянется пляж. За ним земля поднимается, а дальше снова опускается к лиману.","en":"Between sea and lagoon · 8 stops. We are looking inland from the Sea of Azov. Beyond the beach and the first row of houses the land rises, then falls away towards the lagoon."},"cover":"data/golubitskaya.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"wheel","stop":6,"name":{"ru":"Колесо обозрения","en":"Ferris wheel"}}},{"id":"mezmay","name":{"ru":"Мезмай","en":"Mezmay"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Курджипс и Орлиная полка","en":"Kurdzhips and Eagle Ledge"},"lon":39.9595373,"lat":44.1974238,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/mezmay/","aliases":["Мезмай","Mezmay","Слияние рек","Confluence","Покровская церковь","Church of the Intercession","Михайлов камень","Mikhailov Rock","Орлиная полка","Eagle Ledge","Курджипс в ущелье","Kurdzhips gorge","Пальмовый водопад","Palmovy Falls","Чинарёв водопад","Chinaryov Falls"],"description":{"ru":"Над Курджипсом · 8 остановок. Дома Мезмая занимают расширение речной долины. Найди место, где лес отступает от воды и на склоне появляется сетка улиц.","en":"Above the Kurdzhips · 8 stops. Mezmay occupies a widening of the river valley. Look for the patch where the forest draws back from the water and a grid of streets spreads up the slope."},"cover":"data/mezmay.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"outcrop","stop":5,"name":{"ru":"Орлиная полка","en":"Eagle Ledge"}}},{"id":"sirius","name":{"ru":"Сириус","en":"Sirius"},"region":{"ru":"Федеральная территория","en":"Federal territory"},"area":{"ru":"Олимпийский парк и набережная","en":"Olympic Park and the promenade"},"lon":39.9545377,"lat":43.4062071,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/sirius/","aliases":["Сириус","Sirius","Олимпийский парк","Olympic Park","Фишт","Fisht","Шайба","Shayba","Большой","Bolshoy","Айсберг","Iceberg","Чаша огня","Olympic cauldron","Имеретинская набережная","Imeretinsky Harbour","Колесо времени","Wheel of Time"],"description":{"ru":"От порта к огню · 12 остановок. Пройдите вдоль моря, загляните под крышу «Фишта» и посмотрите на фонтан у чаши огня.","en":"From the harbour to the flame · 12 stops. Follow the coast, look inside Fisht Stadium and watch the fountain around the Olympic cauldron."},"cover":"data/sirius.jpg","regionId":"KDA","tour":"coast","stops":12,"scene":{"id":"flame","stop":12,"name":{"ru":"Чаша огня","en":"Olympic cauldron"}}},{"id":"utrish","name":{"ru":"Большой Утриш","en":"Bolshoy Utrish"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Остров у подножия гор","en":"An island below the mountains"},"lon":37.3854412,"lat":44.7604842,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/utrish/","aliases":["Большой Утриш","Bolshoy Utrish","Поворот над морем","Coastal bend","Центральный пляж","Central beach","Мыс Утриш","Cape Utrish","Остров Утриш","Utrish Island","Маяк-памятник","Memorial lighthouse","Маяк-часовня","Lighthouse chapel","Жемчужный водопад","Zhemchuzhny Falls"],"description":{"ru":"Остров у подножия гор · 8 остановок. Проследи изгиб дороги из Сукко. Там, где склон отступает от моря, появились дома, а за ними видны два выступа суши.","en":"An island below the mountains · 8 stops. Follow the road from Sukko. Houses fill a break between hill and sea, with two fingers of land reaching into the water."},"cover":"data/utrish.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"beacon","stop":6,"name":{"ru":"Маяк-памятник","en":"Memorial lighthouse"}}},{"id":"sukko","name":{"ru":"Сукко","en":"Sukko"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Долина кипарисов","en":"Valley of the cypresses"},"lon":37.4039649,"lat":44.7927047,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/sukko/","aliases":["Сукко","Sukko","Село Сукко","Sukko village","Львиная голова","Lion’s Head Castle","Плотина","Dam","Причал","Landing stage","Вид на кипарисы","Cypress overlook","Болотные кипарисы","Bald cypresses","Девингора","Devingora"],"description":{"ru":"Долина кипарисов · 8 остановок. Найди вытянутую чашу между двумя склонами. Это озеро Сукко. На карте показана полная чаша, а в природе вода может отступать.","en":"Valley of the cypresses · 8 stops. Find the long basin tucked between two hills. Lake Sukko is shown full here. The real waterline shifts and can leave the bed exposed."},"cover":"data/sukko.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"grove","stop":7,"name":{"ru":"Болотные кипарисы","en":"Bald cypresses"}}},{"id":"guamka","name":{"ru":"Гуамка","en":"Guamka"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"По рельсам над Курджипсом","en":"Rails above the Kurdzhips"},"lon":39.9024304,"lat":44.2302575,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/guamka/","aliases":["Гуамка","Guamka","Вокзал Гуамка","Guamka station","Гуамская узкоколейка","Guam narrow-gauge line","Начало ущелья","Gorge entrance","Урочище Монахово","Monakhovo","Монахов водопад","Monakhov Falls","Елизаветинская полка","Elizavetinskaya Ledge","Ванна молодости","Bath of Youth"],"description":{"ru":"По рельсам над Курджипсом · 8 остановок. Долина Курджипса заметно сужается за домами. Вглядись в повороты реки. На одном берегу рядом с водой остаётся место для узкоколейки.","en":"Rails above the Kurdzhips · 8 stops. The Kurdzhips valley narrows beyond the houses. Follow the bends to see how little space the railway has beside the river."},"cover":"data/guamka.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"rail","stop":3,"name":{"ru":"Гуамская узкоколейка","en":"Guam narrow-gauge line"}}},{"id":"divnomorskoe","name":{"ru":"Дивноморское","en":"Divnomorskoe"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Две реки и бухта","en":"Two rivers and a bay"},"lon":38.1325506,"lat":44.5040335,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/divnomorskoe/","aliases":["Дивноморское","Divnomorskoe","Адерба и Мезыбь","Aderba and Mezyb","Дворец культуры","House of Culture","Устье Мезыби","Mezyb mouth","Пляж Факел","Fakel Beach","Голубая Даль","Golubaya Dal","Сосновый бор","Pine grove","Голубая Бездна","Blue Abyss"],"description":{"ru":"Две реки и бухта · 8 остановок. Улицы спускаются по широкой долине прямо к морю. Два водотока сходятся за кварталами, откуда до пляжа остаётся одно русло.","en":"Two rivers and a bay · 8 stops. The streets run down a wide valley to the sea. Two streams meet behind the houses and share a single channel to the beach."},"cover":"data/divnomorskoe.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"pine","stop":7,"name":{"ru":"Сосновый бор","en":"Pine grove"}}},{"id":"dzhankhot","name":{"ru":"Джанхот","en":"Dzhankhot"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Дом среди сосен","en":"House among the pines"},"lon":38.156178,"lat":44.464607,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/dzhankhot/","aliases":["Джанхот","Dzhankhot","Устье Хотецая","Khotetsay mouth","Беседка у бухты","Bay pavilion","Дом-музей Короленко","Korolenko House Museum","Храм Серафима Саровского","Church of Seraphim of Sarov","Гора Святой Нины","Mount Saint Nina","Скала Черепаха","Turtle Rock","Сосновый берег","Pine coast"],"description":{"ru":"Дом среди сосен · 8 остановок. Дома Джанхота повторяют изгиб долины Хотецая. Два склона подходят к воде почти вплотную и оставляют просвет для бухты.","en":"House among the pines · 8 stops. The houses of Dzhankhot follow the bends of the Khotetsay valley. The hills nearly meet at the water, leaving a gap for the bay."},"cover":"data/dzhankhot.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"estate","stop":4,"name":{"ru":"Дом-музей Короленко","en":"Korolenko House Museum"}}},{"id":"praskoveevka","name":{"ru":"Прасковеевка","en":"Praskoveevka"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"От села к Парусу","en":"From village to Sail Rock"},"lon":38.2123395,"lat":44.4512091,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/praskoveevka/","aliases":["Прасковеевка","Praskoveevka","Храм Иоанна Предтечи","Church of John the Baptist","Центр села","Village centre","Излучина Джанхота","Dzhankhot bend","Устье Джанхота","Dzhankhot mouth","Скала Парус","Sail Rock","Скала Черепаха","Turtle Rock","Голубая беседка","Blue pavilion"],"description":{"ru":"От села к Парусу · 8 остановок. Между домами и открытым морем лежит отрог хребта. Выход к пляжу выдаёт извилистая лента реки Джанхот.","en":"From village to Sail Rock · 8 stops. A spur of the ridge separates the houses from the open sea. The winding line of the Dzhankhot River reveals the way to the beach."},"cover":"data/praskoveevka.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"sail","stop":6,"name":{"ru":"Скала Парус","en":"Sail Rock"}}},{"id":"ataman","name":{"ru":"Атамань","en":"Ataman"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Станица на мысу","en":"A Cossack village on the cape"},"lon":36.694,"lat":45.217,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/ataman/","aliases":["Атамань","Ataman","Вход в Атамань","Museum entrance","Хата атамана","Ataman’s cottage","Школа","Village school","Хата кузнеца","Blacksmith’s cottage","Правление","Village administration","Часовня","Chapel","Ветряная мельница","Windmill"],"description":{"ru":"Станица на мысу · 8 остановок. Перед тобой музей под открытым небом у Таманского залива. Отдельные дворы складываются в улицы воссозданной казачьей станицы.","en":"A Cossack village on the cape · 8 stops. This open-air museum stands above Taman Bay. Rows of individual farmsteads form the streets of a reconstructed Cossack village."},"cover":"data/ataman.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"hut","stop":3,"name":{"ru":"Хата атамана","en":"Ataman’s cottage"}}},{"id":"dolzhanskaya","name":{"ru":"Должанская","en":"Dolzhanskaya"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"По косе Долгой","en":"Along Dolgaya Spit"},"lon":37.8031173,"lat":46.6341032,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/dolzhanskaya/","aliases":["Должанская","Dolzhanskaya","Храм Троицы Живоначальной","Holy Trinity Church","Лесопарк","Woodland park","Адмиральский причал","Admiralsky beach","Ростовский пляж","Rostovsky Beach","Озёра на косе","Pools on the spit","Сёрф-станция","Windsurf station","Оконечность косы","Tip of the spit"],"description":{"ru":"По косе Долгой · 8 остановок. Коса Долгая отделяет Таганрогский залив от открытой части Азовского моря. К северо-западу полоска суши становится всё тоньше.","en":"Along Dolgaya Spit · 8 stops. Dolgaya Spit separates Taganrog Bay from the open Sea of Azov. Its strip of land grows narrower towards the north-west."},"cover":"data/dolzhanskaya.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"board","stop":7,"name":{"ru":"Сёрф-станция","en":"Windsurf station"}}},{"id":"blagoveshchenskaya","name":{"ru":"Благовещенская","en":"Blagoveshchenskaya"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Песок между водами","en":"Sand between waters"},"lon":37.1292392,"lat":45.0572223,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/blagoveshchenskaya/","aliases":["Благовещенская","Blagoveshchenskaya","Станичное правление","Village administration","Водонапорная башня","Water tower","Витязевский лиман","Vityazevsky Lagoon","Берег Кизилташского лимана","Kiziltashsky Lagoon","Дорога к пляжу","Beach road","Песчаный пляж","Sandy beach","К Бугазской косе","Towards Bugaz Spit"],"description":{"ru":"Песок между водами · 8 остановок. Сверху особенно хорошо видно, как станица занимает перемычку между двумя лиманами. Вдоль моря от неё уходит длинная песчаная полоса.","en":"Sand between waters · 8 stops. The village sits on a strip of ground between two lagoons. A long ribbon of sand leads away from it along the Black Sea."},"cover":"data/blagoveshchenskaya.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"spit","stop":8,"name":{"ru":"К Бугазской косе","en":"Towards Bugaz Spit"}}},{"id":"psebay","name":{"ru":"Псебай","en":"Psebay"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Излучины Малой Лабы","en":"Bends of the Malaya Laba"},"lon":40.7902989,"lat":44.1092655,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/psebay/","aliases":["Псебай","Psebay","Старая станция Псебай","Old Psebay station","Псебайский рынок","Psebay market","ДК «Юбилейный»","Yubileyny cultural centre","Малая Лаба","Malaya Laba","Андрюки","Andryuki","Воскресенско-Михайловский храм","Resurrection and Saint Michael Church","Поляна Лабёнок","Labyonok clearing"],"description":{"ru":"Излучины Малой Лабы · 8 остановок. Псебай вытянулся на левом берегу Малой Лабы. Карта охватывает среднюю часть посёлка и долину до соседней станицы Андрюки.","en":"Bends of the Malaya Laba · 8 stops. Psebay stretches along the left bank of the Malaya Laba. This view covers the central part of town and the valley across to Andryuki."},"cover":"data/psebay.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"river","stop":5,"name":{"ru":"Малая Лаба","en":"Malaya Laba"}}},{"id":"akhtarsk","name":{"ru":"Приморско-Ахтарск","en":"Primorsko-Akhtarsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"У Ахтарского лимана","en":"On the Akhtar estuary"},"lon":38.1712168,"lat":46.0490992,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/akhtarsk/","aliases":["Приморско-Ахтарск","Primorsko-Akhtarsk","Бронекатер №124","Armoured boat No. 124","Набережная","Promenade","Гавань","Harbour","Ахтарский лиман","Akhtar estuary","Краеведческий музей","Local history museum","Кинотеатр «Родина»","Rodina cinema","Храм Новомучеников","Church of the New Martyrs"],"description":{"ru":"У Ахтарского лимана · 8 остановок. Слева за линией берега открывается Азовское море. Проследи, как прямые улицы подходят к дуге берега и меняют направление у гавани.","en":"On the Akhtar estuary · 8 stops. The Sea of Azov opens beyond the shoreline. Follow the street grid down to the water and see how it turns near the harbour."},"cover":"data/akhtarsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"boat","stop":2,"name":{"ru":"Бронекатер №124","en":"Armoured boat No. 124"}}},{"id":"kropotkin","name":{"ru":"Кропоткин","en":"Kropotkin"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"С вокзала к Кубани","en":"From the station to the Kuban"},"lon":40.5750274,"lat":45.4344413,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/kropotkin/","aliases":["Кропоткин","Kropotkin","Вокзал Кавказская","Kavkazskaya station","Кинотеатр «Мир»","Mir cinema","Покровский собор","Intercession Cathedral","Городской парк","Town park","Стадион «Юность»","Yunost stadium","Мост через Кубань","Kuban bridge","Излучина Кубани","Kuban bend"],"description":{"ru":"С вокзала к Кубани · 8 остановок. Найди веер рельсов и проследи улицы в сторону Кубани. Перед поймой сетка кварталов обрывается, а река делает широкую петлю.","en":"From the station to the Kuban · 8 stops. Find the fan of tracks and trace the streets towards the Kuban. The grid breaks off above the floodplain as the river swings into a wide bend."},"cover":"data/kropotkin.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"station","stop":2,"name":{"ru":"Вокзал Кавказская","en":"Kavkazskaya station"}}},{"id":"gulkevichi","name":{"ru":"Гулькевичи","en":"Gulkevichi"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Между путями и прудами","en":"Between the tracks and the ponds"},"lon":40.6962256,"lat":45.3565119,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/gulkevichi/","aliases":["Гулькевичи","Gulkevichi","Станция Гулькевичи","Gulkevichi station","Дом культуры","House of Culture","Городской парк","Town park","Стадион «Венец»","Venets stadium","Троицкая церковь","Trinity Church","Вода у кварталов","Water by the houses","Северные пруды","Northern ponds"],"description":{"ru":"Между путями и прудами · 8 остановок. Пути режут город по диагонали. Другая линия, извилистая и местами почти незаметная, соединяет водоёмы южнее станции.","en":"Between the tracks and the ponds · 8 stops. Rail tracks cut diagonally across town. A second, much less regular line connects the stretches of water south of the station."},"cover":"data/gulkevichi.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"station","stop":2,"name":{"ru":"Станция Гулькевичи","en":"Gulkevichi station"}}},{"id":"novokubansk","name":{"ru":"Новокубанск","en":"Novokubansk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"На краю поймы","en":"At the edge of the floodplain"},"lon":41.0366896,"lat":45.1083184,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/novokubansk/","aliases":["Новокубанск","Novokubansk","Новокубанский КДЦ","Novokubansk cultural centre","Городской парк","Town park","Администрация города","Town administration","Храм Иоанна Богослова","St John the Theologian","Водоёмы поймы","Floodplain pools","Кубань","Kuban River","Южная излучина","Southern bend"],"description":{"ru":"На краю поймы · 8 остановок. Город лежит западнее изгибов Кубани. С высоты особенно заметно, как правильная сетка дорог уступает место извилистым линиям поймы.","en":"At the edge of the floodplain · 8 stops. The town stands west of the bends of the Kuban. The regular grid of streets gives way to curving lines across the floodplain."},"cover":"data/novokubansk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"palace","stop":2,"name":{"ru":"Новокубанский КДЦ","en":"Novokubansk cultural centre"}}},{"id":"kurganinsk","name":{"ru":"Курганинск","en":"Kurganinsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"От станции к Куксе","en":"From the station to the Kuksa"},"lon":40.5894674,"lat":44.8851635,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/kurganinsk/","aliases":["Курганинск","Kurganinsk","Вокзал Курганная","Kurgannaya station","Железная дорога","Railway","Часовня Петра и Павла","Peter and Paul Chapel","Исторический музей","History museum","Вознесенский храм","Ascension Church","Городской пруд","Town pond","Кукса","Kuksa"],"description":{"ru":"От станции к Куксе · 8 остановок. К северу от центра видна железная дорога. К югу расходятся тихие жилые улицы, а за ними появляются зеркала прудов.","en":"From the station to the Kuksa · 8 stops. The railway lies north of the centre. Residential streets spread out to the south, with the surfaces of ponds visible beyond them."},"cover":"data/kurganinsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"station","stop":2,"name":{"ru":"Вокзал Курганная","en":"Kurgannaya station"}}},{"id":"labinsk","name":{"ru":"Лабинск","en":"Labinsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Город над Лабой","en":"Above the Laba"},"lon":40.7242185,"lat":44.6347953,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/labinsk/","aliases":["Лабинск","Labinsk","Лаба","Laba River","Переход через пойму","Floodplain crossing","Парк 45-летия Победы","Victory Anniversary Park","Лабинский музей","Labinsk Museum","Успенский собор","Dormition Cathedral","Кинотеатр «Восход»","Voskhod cinema","Станция Лабинская","Labinskaya station"],"description":{"ru":"Город над Лабой · 8 остановок. Найди Лабу у западной кромки застройки. Между первым рядом домов и извилистым руслом остаётся широкая полоса поймы.","en":"Above the Laba · 8 stops. Look west for the Laba. A wide strip of floodplain separates the winding channel from the first straight rows of houses."},"cover":"data/labinsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"museum","stop":5,"name":{"ru":"Лабинский музей","en":"Labinsk Museum"}}},{"id":"slavyansk","name":{"ru":"Славянск-на-Кубани","en":"Slavyansk-na-Kubani"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"По берегу Протоки","en":"Along the Protoka"},"lon":38.1244609,"lat":45.2590875,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/slavyansk/","aliases":["Славянск-на-Кубани","Slavyansk-na-Kubani","Станция Протока","Protoka station","Памятник участникам Таманского похода","Taman Campaign monument","Мост через Протоку","Protoka bridge","Протока","Protoka River","Свято-Успенский храм","Holy Dormition Church","Парк имени Пономаренко","Ponomarenko Park","Славянский краеведческий музей","Slavyansk Museum of Local History"],"description":{"ru":"По берегу Протоки · 8 остановок. Протока огибает город с востока. Проследи её путь от верхнего края карты и найди место, где к берегу подходит дорога из центра.","en":"Along the Protoka · 8 stops. The Protoka skirts the eastern side of town. Trace it from the north and find the road that runs from the centre to the bank."},"cover":"data/slavyansk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"station","stop":2,"name":{"ru":"Станция Протока","en":"Protoka station"}}},{"id":"krymsk","name":{"ru":"Крымск","en":"Krymsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Излучины Адагума","en":"Bends of the Adagum"},"lon":37.9880177,"lat":44.9295889,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/krymsk/","aliases":["Крымск","Krymsk","Станция Крымская","Krymskaya station","Сквер консервного комбината","Cannery Square","Адагум","Adagum River","Мост через Адагум","Adagum bridge","Краеведческий музей","Local history museum","Районная администрация","District administration","Михаило-Архангельский храм","Church of the Archangel Michael"],"description":{"ru":"Излучины Адагума · 8 остановок. Найди Адагум между кварталами. Он пересекает карту с юго-запада на северо-восток и по пути несколько раз меняет направление.","en":"Bends of the Adagum · 8 stops. Find the Adagum between the blocks. It crosses the map from southwest to northeast, changing direction several times along the way."},"cover":"data/krymsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"station","stop":2,"name":{"ru":"Станция Крымская","en":"Krymskaya station"}}},{"id":"abinsk","name":{"ru":"Абинск","en":"Abinsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"По течению Абина","en":"Following the Abin"},"lon":38.1578189,"lat":44.8649528,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/abinsk/","aliases":["Абинск","Abinsk","Южная переправа","Southern crossing","Мост через Абин","Bridge over the Abin","Дворец спорта","Sports centre","Музей Абинского района","Abinsk District Museum","Дом культуры","House of Culture","Храм Христа Спасителя","Christ the Saviour Church","Станция Абинская","Abinskaya station"],"description":{"ru":"По течению Абина · 8 остановок. Через центральную часть Абинска проходит река Абин. По обе стороны от неё тянутся улицы. Начнём у южного края застройки.","en":"Following the Abin · 8 stops. The Abin runs through the middle of town, with streets on both sides. Start at the southern edge and follow the valley north."},"cover":"data/abinsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"palace","stop":6,"name":{"ru":"Дом культуры","en":"House of Culture"}}},{"id":"timashevsk","name":{"ru":"Тимашёвск","en":"Timashevsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Кирпили и рельсы","en":"The Kirpili and the railway"},"lon":38.9357743,"lat":45.6129685,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/timashevsk/","aliases":["Тимашёвск","Timashevsk","Кирпили","Kirpili River","Переправа через Кирпили","Kirpili crossing","Районная администрация","District administration","Памятник Епистинии Степановой","Epistinia Stepanova memorial","Музей семьи Степановых","Stepanov Family Museum","Кирпильцы","Kirpiltsy River","Тимашевская-1","Timashevskaya-1 station"],"description":{"ru":"Кирпили и рельсы · 8 остановок. Посмотри, как вода охватывает Тимашёвск. На западе видны широкие плёсы Кирпилей, а к юго-востоку тянется долина Кирпильцев.","en":"The Kirpili and the railway · 8 stops. Water wraps around Timashevsk. The broad reaches of the Kirpili lie to the west and the Kirpiltsy valley stretches southeast."},"cover":"data/timashevsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"museum","stop":6,"name":{"ru":"Музей семьи Степановых","en":"Stepanov Family Museum"}}},{"id":"korenovsk","name":{"ru":"Кореновск","en":"Korenovsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"На двух берегах","en":"On both banks"},"lon":39.4487565,"lat":45.4635863,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/korenovsk/","aliases":["Кореновск","Korenovsk","Школьный парк","School Park","Бейсужёк Левый","Beysuzhyok Levy River","Восточная переправа","Eastern crossing","Стадион сахарного завода","Sugar factory stadium","Районный центр культуры","District cultural centre","Храм князя Владимира","Church of St Vladimir","Станция Кореновск","Korenovsk station"],"description":{"ru":"На двух берегах · 8 остановок. С северо-запада на восток карту пересекает Бейсужёк Левый. Отыщи в зелени на противоположных берегах группы домов и соединяющие их дороги.","en":"On both banks · 8 stops. The Beysuzhyok Levy crosses the map from the northwest towards the east. Find the houses on both banks and the roads between them."},"cover":"data/korenovsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"palace","stop":6,"name":{"ru":"Районный центр культуры","en":"District cultural centre"}}},{"id":"tikhoretsk","name":{"ru":"Тихорецк","en":"Tikhoretsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Город у развилки","en":"A town at the junction"},"lon":40.128124,"lat":45.854679,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/tikhoretsk/","aliases":["Тихорецк","Tikhoretsk","Вокзал Тихорецкая","Tikhoretskaya station","Паровоз Победы СО17-12","Victory locomotive SO17-12","Городской Дом культуры","House of Culture","Свято-Успенский храм","Holy Dormition Church","Храм Ксении Петербургской","Church of St Xenia of Petersburg","Юго-западный пруд","Southwestern pond","Железнодорожный узел","Railway junction"],"description":{"ru":"Город у развилки · 8 остановок. Отыщи на карте железнодорожную развилку. Подойди камерой к тому месту, где несколько параллельных путей проходят рядом с городскими улицами.","en":"A town at the junction · 8 stops. Look for the fork in the railway. Move towards the point where several parallel tracks run alongside the streets of Tikhoretsk."},"cover":"data/tikhoretsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"engine","stop":3,"name":{"ru":"Паровоз Победы СО17-12","en":"Victory locomotive SO17-12"}}},{"id":"ust-labinsk","name":{"ru":"Усть-Лабинск","en":"Ust-Labinsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"У слияния двух рек","en":"Where two rivers meet"},"lon":39.6901178,"lat":45.2094926,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/ust-labinsk/","aliases":["Усть-Лабинск","Ust-Labinsk","Станция Усть-Лабинская","Ust-Labinskaya station","Краеведческий музей","Local history museum","Районный дом культуры","District House of Culture","Храм Сергия Радонежского","Church of St Sergius of Radonezh","Александровская крепость","Alexandrovskaya Fortress","Устье Лабы","Mouth of the Laba","Мост через Кубань","Kuban bridge"],"description":{"ru":"У слияния двух рек · 8 остановок. Найди на юге две сходящиеся реки. От их слияния переведи взгляд на север, к улицам Усть-Лабинска на правом берегу Кубани.","en":"Where two rivers meet · 8 stops. Look south for the two rivers joining below town. Turn north to see the streets of Ust-Labinsk on the right bank of the Kuban."},"cover":"data/ust-labinsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"river","stop":7,"name":{"ru":"Устье Лабы","en":"Mouth of the Laba"}}},{"id":"belorechensk","name":{"ru":"Белореченск","en":"Belorechensk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Переход через Белую","en":"Crossing the Belaya"},"lon":39.8712943,"lat":44.7614149,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/belorechensk/","aliases":["Белореченск","Belorechensk","Станция Белореченская","Belorechenskaya station","Храм Успения Богородицы","Dormition Church","Районная администрация","District administration","Памятник Валентине Толкуновой","Valentina Tolkunova monument","Парк Победы","Victory Park","Белая","Belaya River","Переправа через Белую","Belaya crossing"],"description":{"ru":"Переход через Белую · 8 остановок. Белая огибает город с запада. Найди на юге переправу и сравни изгиб долины с направлением путей в восточной части Белореченска.","en":"Crossing the Belaya · 8 stops. The Belaya skirts the west side of town. Find the southern crossing and compare the bend in the valley with the railway to the east."},"cover":"data/belorechensk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"station","stop":2,"name":{"ru":"Станция Белореченская","en":"Belorechenskaya station"}}},{"id":"apsheronsk","name":{"ru":"Апшеронск","en":"Apsheronsk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"Долина Пшехи","en":"The Pshekha valley"},"lon":39.733173,"lat":44.4674401,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/apsheronsk/","aliases":["Апшеронск","Apsheronsk","Городской Дом культуры","House of Culture","Станция Апшеронская","Apsheronskaya station","Автовокзал","Bus station","Мост через Пшеху","Pshekha bridge","Пшеха","Pshekha River","Туха","Tukha River","Переправа через Туху","Tukha crossing"],"description":{"ru":"Долина Пшехи · 8 остановок. Посмотри, как улицы Апшеронска заполняют долину между склонами. К востоку от центра тянется Пшеха, а ближе к нам течёт Туха.","en":"The Pshekha valley · 8 stops. See how the streets of Apsheronsk fill the valley between the slopes. The Pshekha runs east of the centre and the Tukha lies closer."},"cover":"data/apsheronsk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"palace","stop":2,"name":{"ru":"Городской Дом культуры","en":"House of Culture"}}},{"id":"khadyzhensk","name":{"ru":"Хадыженск","en":"Khadyzhensk"},"region":{"ru":"Краснодарский край","en":"Krasnodar Krai"},"area":{"ru":"В петлях Пшиша","en":"The looping Pshish"},"lon":39.5369484,"lat":44.4231032,"tz":"Europe/Moscow","status":"live","url":"https://wolfiejustfine.github.io/living-city/khadyzhensk/","aliases":["Хадыженск","Khadyzhensk","Смотровая площадка","Lookout","Первомайский парк","Pervomaysky Park","Мост через Пшиш","Pshish bridge","Дом культуры «Нефтяник»","Neftyanik House of Culture","Городская администрация","Town administration","Православный храм","Orthodox church","Излучина Пшиша","Pshish bend"],"description":{"ru":"В петлях Пшиша · 8 остановок. Проследи излучины Пшиша с юго-запада на север. Улицы Хадыженска занимают участки, где между склонами и рекой остаётся ровная земля.","en":"The looping Pshish · 8 stops. Trace the bends of the Pshish from southwest to north. The streets of Khadyzhensk occupy strips of level ground between river and slopes."},"cover":"data/khadyzhensk.jpg","regionId":"KDA","tour":"route","stops":8,"scene":{"id":"palace","stop":5,"name":{"ru":"Дом культуры «Нефтяник»","en":"Neftyanik House of Culture"}}}]}, center=[-334.19629627750896, 826.3411824675745];
let cities=register(catalog,center);
let city=cities.find(c=>c.id===id);
const locale=()=>document.documentElement.lang==='ru'?'ru':'en';
if(performance.getEntriesByType('navigation')[0]?.type==='back_forward'){
 const saved=backLanguage();
 if(saved&&saved!==locale()){
  const url=new URL(location.href);url.searchParams.set('lang',saved);
  history.replaceState(history.state,'',url);document.documentElement.lang=saved
 }
}
let modal;
addEventListener('keydown',e=>{
 if(modal?.open){
  if(e.composedPath().some(el=>el.id==='list'))modal.querySelector('#list').onkeydown(e);
  e.stopImmediatePropagation()
 }
},true);
document.addEventListener('DOMContentLoaded',()=>{
 const host=document.createElement('lc-navigation');
 host.dataset.id=id;
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style></style>
 <nav>
  <a id="atlas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21zM9 3v15.5M15 5.5V21"/></svg><span></span></a>
  <button id="switch" aria-haspopup="dialog" aria-expanded="false"><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
 </nav>
 <dialog aria-labelledby="heading">
  <header><h2 id="heading"></h2><button id="locale" hidden></button><button id="close" autofocus><svg viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6"/></svg></button></header>
  <div id="tourTools" hidden><a id="startTour"></a><select id="stopChoice"></select></div>
  <div id="list"></div>
  <footer><a id="return"></a><a id="credits" target="_blank" rel="noopener"></a><a href="https://world.pja.fyi/" target="_blank" rel="noopener">Living World <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></a></footer>
 </dialog>`;
 const $=selector=>root.querySelector(selector);
 $('style').textContent=":host{all:initial;position:fixed;top:max(var(--p,var(--pad,18px)),env(safe-area-inset-top));left:max(var(--p,var(--pad,18px)),env(safe-area-inset-left));z-index:2;color:#f5fbff;font:500 15px/1.3 \"Segoe UI\",Arial,sans-serif;--mint:#9aefde;--edge:1px solid #d5faff30}\n*{box-sizing:border-box}\nsvg{display:block;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}\nbutton,a{font:inherit;color:inherit;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;text-decoration:none;background:none;border:0;padding:0;border-radius:10px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\nbutton:hover,a:hover{background:#a1efd91a}\n:focus-visible{outline:2px solid var(--mint);outline-offset:-2px}\nnav,dialog{background:rgba(9,30,44,.91);backdrop-filter:blur(16px);border:var(--edge);box-shadow:0 6px 24px #03192638;border-radius:15px}\nnav{display:flex;padding:3px;align-items:center;gap:1px;max-width:calc(100vw - 130px)}\nnav>*{height:40px;padding:0 12px}\n#atlas{font-size:14px;color:var(--mint);font-weight:600;flex:none}\n#switch{font-weight:650;font-size:17px;letter-spacing:-.02em;min-width:0}\n#switch span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.4}\n#switch svg{width:17px;color:var(--mint)}\nnav:before{content:'';height:22px;border-left:var(--edge);order:1}\n#switch{order:2}\ndialog{padding:0;margin:auto;width:min(380px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 26px - env(safe-area-inset-bottom) - env(safe-area-inset-top));overflow:hidden;background:#0a2334f7;color:#f6fafc;border-radius:22px}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#03142187}\nheader,footer{display:flex;align-items:center;justify-content:space-between;flex:none;padding:10px 12px 8px 20px}\nheader{border-bottom:var(--edge)}\n#close{width:42px;height:42px;background:#a0d4ef12;border-radius:50%}\nh2{font-size:21px;letter-spacing:-.03em;margin:0}\n#list{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:6px 9px;min-height:0}\n#list a{justify-content:flex-start;padding:9px;gap:13px;border-radius:13px}\n#list svg.cover{margin:0;width:68px;height:44px;stroke:none;border-radius:8px;object-fit:cover;background:#173847}\n#list strong,#list small{display:block}\n#list strong{font-size:16px;letter-spacing:-.015em}\n#list small{color:#aac2cf;font-size:12px;margin-top:3px}\n#list svg{margin-left:auto;color:var(--mint);width:16px}\nfooter{border-top:var(--edge);padding:4px 10px}\nfooter a{color:#aac2cf;font-size:13px;padding:0 10px;min-height:44px}\n#return{color:var(--mint);font-weight:600;font-size:14px}\n#return:before{content:'←';font-size:18px}\n@media(max-width:980px),(max-height:550px){\n #atlas span{display:none}\n #atlas,#switch{padding:0 9px}#switch{font-size:16px;gap:5px}\n}\n@media(max-width:735px){:host{top:max(11px,env(safe-area-inset-top));left:max(11px,env(safe-area-inset-left))}}\n@media(max-width:380px){nav{max-width:calc(100vw - 122px)}#switch{font-size:15px}#switch svg{width:14px}}\n@media(max-height:550px){\n :host{top:11px;left:11px}\n nav{max-width:132px}#switch{font-size:13px;padding:0 5px}\n #switch span{display:none}\n #switch:before{content:attr(data-short)}\n\n header{padding-block:5px}h2{font-size:18px}\n}\n@media(max-width:700px){:host([data-id=khabarovsk]) nav{max-width:calc(100vw - 183px)}:host([data-id=khabarovsk]) #switch{font-size:14px;padding-inline:5px}}\n\nfooter svg{width:14px;height:14px}\n#locale[hidden]{display:none}\n#locale{margin-left:auto;margin-right:8px;min-width:42px;height:40px;color:var(--mint);font-size:14px}\n@media(max-width:365px) and (min-height:551px){\n :host([data-id=khabarovsk]) nav{max-width:calc(100vw - 169px)}\n :host([data-id=khabarovsk]) #switch{font-size:13px;gap:2px;padding-inline:4px}\n :host([data-id=khabarovsk]) #atlas{padding:0 8px}\n}\n#list{position:relative;overflow-anchor:none;padding:0 9px;max-height:75dvh}\n#list:before{display:block;content:\"\";height:var(--extent,0)}\n#list a{position:absolute;left:9px;right:9px;height:62px}\n#list a span{min-width:0}#list strong,#list small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#list img{width:68px;height:44px;object-fit:cover;border-radius:8px;flex:none}\n#list img:not([src]){display:none}\n#startTour[hidden]{display:none}\n#startTour{margin:10px 12px 4px;flex:none;min-height:42px;font-size:14px;font-weight:650;color:#ffdb91;background:#ffdb9112}\n#startTour:hover{background:#ffdb9124}\n@media(max-height:460px){#startTour{margin:3px 8px;min-height:32px}}\n#tourTools:not([hidden]){display:flex;align-items:center;gap:6px;flex:none;padding:6px 12px;border-bottom:var(--edge)}\n#stopChoice{border-radius:9px;color:#e3f4fb;background:#15364a;border:var(--edge);font:inherit;font-size:14px;height:40px;padding:0 6px;min-width:0;flex:1}\n#startTour{order:2;margin:0;min-height:40px;padding:0 12px}\n@media(max-width:480px){footer a{padding:0 4px;font-size:12px}footer svg{display:none}}\n";
 if(id==='yeysk'){
  $('style').textContent+=`@media(max-width:960px),(max-height:630px){:host([data-film]) #switch,:host([data-film]) #atlas span{display:none}:host([data-film]) #atlas{width:36px;padding:0;min-height:36px;height:36px}}`;
  const syncFilm=()=>host.toggleAttribute('data-film',document.body.hasAttribute('data-guided')||document.body.classList.contains('cinema'));
  const filmObserver=new MutationObserver(syncFilm);
  filmObserver.observe(document.body,{attributes:true,attributeFilter:['class','data-guided']});observers.push(filmObserver);syncFilm()
 }
 modal=$('dialog');
 root.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a&&(a.id==='startTour'||a.id==='atlas'||a.id==='return'||a.dataset.city))carryView(e,a,transit)
 });
 const toggle=$('#switch'),atlas=$('#atlas'),list=$('#list');
 function translate(){
  if(!city)return;
  const lang=locale(),ru=lang==='ru';
  document.body.dataset.locale=lang;
  $('#credits').href=new URL('credits.html#'+lang,atlasBase);
  $('#credits').textContent=ru?'Источники':'Credits';
  const start=$('#startTour');
  $('#tourTools').hidden=!city.tour;
  if(city.tour){
   start.href=cityLink(city,lang,true,siteBase);
   const choice=$('#stopChoice');
   choice.ariaLabel=ru?'Остановка экскурсии':'Tour stop';
   choice.replaceChildren(...Array.from({length:city.stops},(_,i)=>new Option((ru?'Остановка ':'Stop ')+(i+1),i+1)));
   const updateStop=()=>{
    const u=new URL(cityLink(city,lang,true,siteBase));
    u.searchParams.set('stop',choice.value);start.href=u.href;
    start.textContent=ru?'К экскурсии →':'Open tour →'
   };
   choice.onchange=updateStop;updateStop()
  }
  if(id!=='yeysk'&&id!=='armavir'&&id!=='goryachy-klyuch'&&id!=='temryuk'&&id!=='vityazevo'&&id!=='taman'&&id!=='abrau'&&id!=='polyana'&&id!=='khadyzhensk'&&id!=='apsheronsk'&&id!=='belorechensk'&&id!=='ust-labinsk'&&id!=='tikhoretsk'&&id!=='korenovsk'&&id!=='timashevsk'&&id!=='abinsk'&&id!=='krymsk'&&id!=='slavyansk'&&id!=='labinsk'&&id!=='kurganinsk'&&id!=='novokubansk'&&id!=='gulkevichi'&&id!=='kropotkin'&&id!=='akhtarsk'&&id!=='psebay'&&id!=='blagoveshchenskaya'&&id!=='dolzhanskaya'&&id!=='ataman'&&id!=='praskoveevka'&&id!=='dzhankhot'&&id!=='divnomorskoe'&&id!=='guamka'&&id!=='sukko'&&id!=='utrish'&&id!=='sirius'&&id!=='mezmay'&&id!=='golubitskaya'&&id!=='dzhubga'&&id!=='kabardinka'&&id!=='arkhipo-osipovka')for(const [key,rus,eng] of [
   ['search','Поиск мест','Find places'],['tour','Экскурсия','Tour'],['north','Север сверху','Face north'],
   ['plus','Приблизить','Zoom in'],['minus','Отдалить','Zoom out'],['home','Начальный вид','Reset view'],
   ['info','О карте','About this map'],['move','Движение','Traffic'],['motion','Движение','Traffic']
  ]){
   const el=document.querySelector('button#'+key);
   if(el)el.title=el.ariaLabel=ru?rus:eng
  }
  $('nav').ariaLabel=ru?'Навигация по атласу':'Atlas navigation';
  $('#atlas span').textContent=ru?'Атлас':'Atlas';
  atlas.title=atlas.ariaLabel=$('#return').textContent=ru?'К атласу':'Back to atlas';
  atlas.href=$('#return').href=atlasLink(atlasBase,id,lang);
  $('#switch span').textContent=city.name[lang];toggle.dataset.short=ru?'Города':'Cities';
  toggle.title=$('#heading').textContent=ru?'Другой город':'Switch city';
  toggle.ariaLabel=city.name[lang]+' · '+toggle.title;
  $('#locale').textContent=ru?'EN':'RU';
  $('#locale').ariaLabel=ru?'English':'Русский';
  $('#close').ariaLabel=ru?'Закрыть':'Close';
  if(modal.open)render()
 }
 const menuRows=windowList(list,62,()=>{
  const a=document.createElement('a');
  a.innerHTML='<img alt="" decoding="async" loading="lazy"><span><strong></strong><small></small></span><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>';
  a.firstChild.onerror=()=>a.firstChild.removeAttribute('src');return a
 },(row,c)=>{
  const lang=locale();row.dataset.city=c.id;row.href=cityLink(c,lang,false,siteBase);
  row.querySelector('strong').textContent=c.name[lang];
  row.querySelector('small').textContent=c.localOnly?(lang==='ru'?'Локальная версия':'Local preview'):c.region[lang];
  if(c.cover)row.firstChild.src=new URL('thumbs/'+c.id+'.webp',atlasBase).href;
  else row.firstChild.removeAttribute('src')
 });
 observers.push({disconnect:()=>menuRows.dispose()});
 list.onkeydown=e=>menuRows.step(e,$('#close'));
 function render(){
  const lang=locale(),cmp=new Intl.Collator(lang);
  const rows=cities.filter(c=>c.status==='live'&&c.id!==id).sort((a,b)=>cmp.compare(a.name[lang],b.name[lang]));
  menuRows.set(rows,lang,list.scrollTop)
 }
 toggle.onclick=()=>{
  const playing=(id==='taman'||(id==='abrau'||((((((((((((((((((((((((((((((((id==='polyana'||id==='khadyzhensk')||id==='apsheronsk')||id==='belorechensk')||id==='ust-labinsk')||id==='tikhoretsk')||id==='korenovsk')||id==='timashevsk')||id==='abinsk')||id==='krymsk')||id==='slavyansk')||id==='labinsk')||id==='kurganinsk')||id==='novokubansk')||id==='gulkevichi')||id==='kropotkin')||id==='akhtarsk')||id==='psebay')||id==='blagoveshchenskaya')||id==='dolzhanskaya')||id==='ataman')||id==='praskoveevka')||id==='dzhankhot')||id==='divnomorskoe')||id==='guamka')||id==='sukko')||id==='utrish')||id==='sirius')||id==='mezmay')||id==='golubitskaya')||id==='dzhubga')||id==='kabardinka')||id==='arkhipo-osipovka')))?document.querySelector('#story[data-state=playing] #tourplay'):(id==='armavir'||(id==='goryachy-klyuch'||(id==='temryuk'||(id==='vityazevo'||(id==='taman'||(id==='abrau'||((((((((((((((((((((((((((((((((id==='polyana'||id==='khadyzhensk')||id==='apsheronsk')||id==='belorechensk')||id==='ust-labinsk')||id==='tikhoretsk')||id==='korenovsk')||id==='timashevsk')||id==='abinsk')||id==='krymsk')||id==='slavyansk')||id==='labinsk')||id==='kurganinsk')||id==='novokubansk')||id==='gulkevichi')||id==='kropotkin')||id==='akhtarsk')||id==='psebay')||id==='blagoveshchenskaya')||id==='dolzhanskaya')||id==='ataman')||id==='praskoveevka')||id==='dzhankhot')||id==='divnomorskoe')||id==='guamka')||id==='sukko')||id==='utrish')||id==='sirius')||id==='mezmay')||id==='golubitskaya')||id==='dzhubga')||id==='kabardinka')||id==='arkhipo-osipovka')))))))?document.querySelector('#guide[data-playing="true"] #tourplay'):id==='yeysk'?document.querySelector('body[data-guided] #roll[aria-pressed="true"]'):document.querySelector('body.cinema #toggleTour:is([title="Пауза"],[title="Pause"]),#playFilm[data-mode="pause"],#autoplay[aria-pressed="true"],#tourPlay[aria-pressed="true"]');
  if(playing?.getClientRects().length)playing.click();
  if(city.tour){
   const q=new URLSearchParams(location.search),select=$('#stopChoice');
   select.value=String(Math.max(1,Math.min(city.stops,parseInt(q.get('stop'))||1)));select.onchange()
  }
  syncLocaleButton();modal.showModal();list.scrollTop=0;render();toggle.setAttribute('aria-expanded','true')
 };
 $('#close').onclick=()=>modal.close();
 modal.onclick=e=>{
  const r=modal.getBoundingClientRect();
  if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
 };
 modal.onclose=()=>{toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true})};
 addEventListener('pagehide',e=>{if(!e.persisted&&modal.open)modal.close()});
 const languages=document.querySelector((id==='goryachy-klyuch'||(id==='temryuk'||(id==='vityazevo'||(id==='taman'||(id==='abrau'||((((((((((((((((((((((((((((((((id==='polyana'||id==='khadyzhensk')||id==='apsheronsk')||id==='belorechensk')||id==='ust-labinsk')||id==='tikhoretsk')||id==='korenovsk')||id==='timashevsk')||id==='abinsk')||id==='krymsk')||id==='slavyansk')||id==='labinsk')||id==='kurganinsk')||id==='novokubansk')||id==='gulkevichi')||id==='kropotkin')||id==='akhtarsk')||id==='psebay')||id==='blagoveshchenskaya')||id==='dolzhanskaya')||id==='ataman')||id==='praskoveevka')||id==='dzhankhot')||id==='divnomorskoe')||id==='guamka')||id==='sukko')||id==='utrish')||id==='sirius')||id==='mezmay')||id==='golubitskaya')||id==='dzhubga')||id==='kabardinka')||id==='arkhipo-osipovka'))))))?'#lang':id==='armavir'?'#langs':id==='yeysk'?'#prefs':'#languages');
 // The original Amur tour hides its RU/EN bar in short landscape windows.
 function syncLocaleButton(){
  $('#locale').hidden=false
 }
 $('#locale').onclick=()=>(id==='goryachy-klyuch'||(id==='temryuk'||(id==='vityazevo'||(id==='taman'||(id==='abrau'||((((((((((((((((((((((((((((((((id==='polyana'||id==='khadyzhensk')||id==='apsheronsk')||id==='belorechensk')||id==='ust-labinsk')||id==='tikhoretsk')||id==='korenovsk')||id==='timashevsk')||id==='abinsk')||id==='krymsk')||id==='slavyansk')||id==='labinsk')||id==='kurganinsk')||id==='novokubansk')||id==='gulkevichi')||id==='kropotkin')||id==='akhtarsk')||id==='psebay')||id==='blagoveshchenskaya')||id==='dolzhanskaya')||id==='ataman')||id==='praskoveevka')||id==='dzhankhot')||id==='divnomorskoe')||id==='guamka')||id==='sukko')||id==='utrish')||id==='sirius')||id==='mezmay')||id==='golubitskaya')||id==='dzhubga')||id==='kabardinka')||id==='arkhipo-osipovka'))))))?languages.click():languages.querySelector('button[lang="'+(locale()==='en'?'ru':'en')+'"]').click();
 addEventListener('resize',()=>{if(modal.open)syncLocaleButton()});
 languages.addEventListener('click',e=>{
  if(e.target.closest('button'))queueMicrotask(()=>saveLanguage(locale()))
 });
 const translationObserver=new MutationObserver(translate);observers.push(translationObserver);
 translationObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 addEventListener('pageshow',e=>{
  const saved=backLanguage();
  if(e.persisted&&saved&&saved!==locale())(id==='goryachy-klyuch'||(id==='temryuk'||(id==='vityazevo'||(id==='taman'||(id==='abrau'||((((((((((((((((((((((((((((((((id==='polyana'||id==='khadyzhensk')||id==='apsheronsk')||id==='belorechensk')||id==='ust-labinsk')||id==='tikhoretsk')||id==='korenovsk')||id==='timashevsk')||id==='abinsk')||id==='krymsk')||id==='slavyansk')||id==='labinsk')||id==='kurganinsk')||id==='novokubansk')||id==='gulkevichi')||id==='kropotkin')||id==='akhtarsk')||id==='psebay')||id==='blagoveshchenskaya')||id==='dolzhanskaya')||id==='ataman')||id==='praskoveevka')||id==='dzhankhot')||id==='divnomorskoe')||id==='guamka')||id==='sukko')||id==='utrish')||id==='sirius')||id==='mezmay')||id==='golubitskaya')||id==='dzhubga')||id==='kabardinka')||id==='arkhipo-osipovka'))))))?languages.click():languages.querySelector('button[lang="'+saved+'"]')?.click()
 });
 const style=document.createElement('style');
 style.textContent=`body.lc-ready>header{display:none}
 @media(max-height:550px){
  body.lc-ready:has(aside:not([hidden])) lc-navigation{left:auto;right:calc(124px + env(safe-area-inset-right,0px));top:12px}
  body.lc-ready:has(aside:not([hidden])) #skystrip{top:64px;right:12px;max-width:49vw}
  body.lc-ready:has(aside:not([hidden])) lc-navigation[data-id=khabarovsk]{top:85px;right:var(--pad)}
 }`;
 style.textContent+="body.lc-ready{--lc-ink:#0b2232;--lc-sea:#9aefde;--lc-sun:#ffdb91;--lc-line:#d5faff30;--lc-font:\"Segoe UI\",Arial,sans-serif}\nbody.lc-ready :is(#languages,#dock,#bottom,#controls,#lightModes,#conditionsButton,#trip,#film,aside.glass,#watch){\n background:rgba(9,30,44,.93)!important;border:1px solid var(--lc-line)!important;border-radius:15px!important;\n color:#f5fbff!important;box-shadow:0 6px 24px #03192638!important;font-family:var(--lc-font)!important\n}\nbody.lc-ready :is(#dock,#bottom,#controls,#languages,#lightModes,#routeBar,#tourKeys,#transport) button{\n font-family:var(--lc-font)!important;border-radius:10px!important;touch-action:manipulation;transition:background-color .14s,color .14s\n}\nbody.lc-ready :is(#dock,#bottom)>button{font-weight:600!important;color:#f5fbff!important}\nbody.lc-ready :is(#dock,#bottom)>#tour{background:var(--lc-sun)!important;color:var(--lc-ink)!important}\nbody.lc-ready :is(#languages,#lightModes,#controls,#dock,#bottom) button:is([aria-pressed=true],.active,.selected),\nbody.lc-ready[data-locale=ru] #languages button[lang=ru],body.lc-ready[data-locale=en] #languages button[lang=en]{\n background:var(--lc-sea)!important;color:var(--lc-ink)!important\n}\nbody.lc-ready #controls button{color:#f5fbff;border-color:var(--lc-line)!important}\nbody.lc-ready #controls #north{color:var(--lc-sea)}\nbody.lc-ready :is(#routeBar,#tourKeys,#transport) :is(#next,#tourNext,#nextFilm){background:var(--lc-sun)!important;color:var(--lc-ink)!important}\nbody.lc-ready :is(button,input,select,a):focus-visible{outline:2px solid var(--lc-sea)!important;outline-offset:2px}\n@media(hover:hover){body.lc-ready :is(#dock,#bottom,#languages,#controls,#lightModes) button:hover{background-color:#a1efd926;filter:brightness(1.1)}}\n@media(min-width:950px) and (min-height:600px){\n body.lc-ready :is(#dock,#bottom){gap:4px;padding:4px}\n body.lc-ready :is(#dock,#bottom)>button{font-size:14px!important;min-height:42px}\n body.lc-ready #controls button{width:42px;min-height:42px}\n body.lc-ready #languages button{min-width:40px;min-height:36px;font-size:13px;font-weight:650}\n}\n@media(prefers-reduced-motion:reduce){body.lc-ready button{transition:none!important}}\n@media(max-height:550px){\n body.lc-ready:has(lc-navigation):not(:has(aside:not([hidden]))) #skystrip{left:50%!important;right:auto!important;top:10px!important;transform:translateX(-50%)!important;max-width:calc(100vw - 300px)}\n}\n@media(max-height:550px) and (max-width:510px){\n body.lc-ready:has(lc-navigation):not(:has(aside:not([hidden]))) #skystrip{top:65px!important;max-width:94vw}\n}\n/* Sochi's motion panel fills the left column in landscape. Restore navigation on close. */\n@media(max-height:520px){\n body.lc-ready:has(#sims:not([hidden])) lc-navigation[data-id=sochi]{visibility:hidden}\n body.lc-ready:has(lc-navigation[data-id=sochi]):has(#sims:not([hidden])) #skystrip{left:auto!important;right:9px!important;top:8px!important;transform:none!important;max-width:50vw}\n}\nbody.lc-ready[data-boat=free] #controls[data-port]{left:max(13px,env(safe-area-inset-left));right:auto}\n";
 if(id!=='yeysk'&&id!=='armavir'&&id!=='goryachy-klyuch'&&id!=='temryuk'&&id!=='vityazevo'&&id!=='taman'&&id!=='abrau'&&id!=='polyana'&&id!=='khadyzhensk'&&id!=='apsheronsk'&&id!=='belorechensk'&&id!=='ust-labinsk'&&id!=='tikhoretsk'&&id!=='korenovsk'&&id!=='timashevsk'&&id!=='abinsk'&&id!=='krymsk'&&id!=='slavyansk'&&id!=='labinsk'&&id!=='kurganinsk'&&id!=='novokubansk'&&id!=='gulkevichi'&&id!=='kropotkin'&&id!=='akhtarsk'&&id!=='psebay'&&id!=='blagoveshchenskaya'&&id!=='dolzhanskaya'&&id!=='ataman'&&id!=='praskoveevka'&&id!=='dzhankhot'&&id!=='divnomorskoe'&&id!=='guamka'&&id!=='sukko'&&id!=='utrish'&&id!=='sirius'&&id!=='mezmay'&&id!=='golubitskaya'&&id!=='dzhubga'&&id!=='kabardinka'&&id!=='arkhipo-osipovka')document.head.append(style);
 // Keep native listeners, keyboard order, and all city-specific tools.
 const dock=document.querySelector('#dock,#bottom'), controls=document.querySelector('#controls');
 // A free boat can drift behind the right-hand controls after a touch drag.
 // Read its existing transform, avoiding a forced layout on every moving frame.
 if(controls&&['khabarovsk','gelendzhik'].includes(id)){
  let marker;
  function avoidBoat(){
   const free=document.body.dataset.boat==='free';
   if(free&&!marker){
    marker=document.getElementById('boatTarget');
    if(marker)observer.observe(marker,{attributes:true,attributeFilter:['style','hidden']})
   }
   const x=free&&marker&&!marker.hidden?Number(/^translate3d\((-?\d+)px/.exec(marker.style.transform)?.[1])+23:NaN;
   const shift=Number.isFinite(x)&&x>innerWidth*(controls.hasAttribute('data-port')?.57:.68);
   controls.toggleAttribute('data-port',shift)
  }
  const observer=new MutationObserver(avoidBoat);observers.push(observer);
  observer.observe(document.body,{attributes:true,attributeFilter:['data-boat']});
  addEventListener('resize',avoidBoat);avoidBoat()
 }
 function order(group,ids){
  if(!group)return;
  for(const key of ids.reverse()){
   const el=group.querySelector(':scope > button#'+key);
   if(el)group.prepend(el)
  }
 }
 order(dock,['search','tour','motion','move']);
 if(id!=='yeysk'&&id!=='armavir'&&id!=='goryachy-klyuch'&&id!=='temryuk'&&id!=='vityazevo'&&id!=='taman'&&id!=='abrau'&&id!=='polyana'&&id!=='khadyzhensk'&&id!=='apsheronsk'&&id!=='belorechensk'&&id!=='ust-labinsk'&&id!=='tikhoretsk'&&id!=='korenovsk'&&id!=='timashevsk'&&id!=='abinsk'&&id!=='krymsk'&&id!=='slavyansk'&&id!=='labinsk'&&id!=='kurganinsk'&&id!=='novokubansk'&&id!=='gulkevichi'&&id!=='kropotkin'&&id!=='akhtarsk'&&id!=='psebay'&&id!=='blagoveshchenskaya'&&id!=='dolzhanskaya'&&id!=='ataman'&&id!=='praskoveevka'&&id!=='dzhankhot'&&id!=='divnomorskoe'&&id!=='guamka'&&id!=='sukko'&&id!=='utrish'&&id!=='sirius'&&id!=='mezmay'&&id!=='golubitskaya'&&id!=='dzhubga'&&id!=='kabardinka'&&id!=='arkhipo-osipovka')order(controls,['north','plus','minus','home','labels']);
 const glyph=dock?.querySelector('#tour svg');
 if(glyph)glyph.innerHTML='<path d="M5 18h11a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6h5"/><circle cx="5" cy="18" r="2.6" fill="currentColor"/><path d="m13 1 5 3-5 3Z" fill="currentColor"/>';
 if((id==='goryachy-klyuch'||(id==='temryuk'||(id==='vityazevo'||(id==='taman'||(id==='abrau'||((((((((((((((((((((((((((((((((id==='polyana'||id==='khadyzhensk')||id==='apsheronsk')||id==='belorechensk')||id==='ust-labinsk')||id==='tikhoretsk')||id==='korenovsk')||id==='timashevsk')||id==='abinsk')||id==='krymsk')||id==='slavyansk')||id==='labinsk')||id==='kurganinsk')||id==='novokubansk')||id==='gulkevichi')||id==='kropotkin')||id==='akhtarsk')||id==='psebay')||id==='blagoveshchenskaya')||id==='dolzhanskaya')||id==='ataman')||id==='praskoveevka')||id==='dzhankhot')||id==='divnomorskoe')||id==='guamka')||id==='sukko')||id==='utrish')||id==='sirius')||id==='mezmay')||id==='golubitskaya')||id==='dzhubga')||id==='kabardinka')||id==='arkhipo-osipovka'))))))){
   $('style').textContent+=`:host{position:static;display:block;color:white;pointer-events:auto}nav{background:#153d35;border-radius:26px;box-shadow:none;padding:0;max-width:250px}#switch,#atlas{min-height:40px;padding:0 10px;height:40px;font-size:14px}#switch:before{display:none}#switch span{display:block}
   @media(max-width:1000px),(max-height:510px){#atlas span{display:none}#switch,#atlas{padding:0 7px;font-size:12px;min-height:36px;height:36px}nav{max-width:185px}}
   @media(max-width:430px){#switch span{display:none}#switch:before{display:block;content:attr(data-short)}#switch,#atlas{padding:0 6px}nav{max-width:124px}}
   @media(max-width:350px){#switch:before{display:none}}`;
   document.querySelector('#home').after(host)
  }else if(id==='armavir'){
   $('style').textContent+=`:host{position:static;display:block;color:white}nav{background:#15483f;border-radius:12px;box-shadow:none;padding:0;max-width:230px}#switch,#atlas{min-height:33px;padding:0 10px;height:33px;font:700 14px/1.1 Manrope,Arial,sans-serif}
   @media(max-width:980px),(max-height:550px){#switch:before{display:none}#switch span{display:block}#atlas span{display:none}#switch,#atlas{padding:0 8px;min-height:31px;height:31px;font-size:13px}nav{max-width:156px}}
   @media(max-width:360px){#switch,#atlas{padding:0 6px}nav{max-width:141px}}`;
   document.querySelector('#world').before(host);

  }else document.body.insertBefore(host,document.querySelector('header'));
 if(city)document.body.classList.add('lc-ready');else host.hidden=true;
 if(city)translate();
 // A saved registry keeps the menu usable during network failures.
 fetch(new URL('cities.json',atlasBase),{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(raw=>{
  if(raw&&JSON.stringify(raw)===JSON.stringify(catalog))return;
  const updated=register(raw,center);
  const current=updated.find(c=>c.id===id);
  if(current){cities=updated;city=current;host.hidden=false;document.body.classList.add('lc-ready');translate()}
 }).catch(()=>{});
});

})();
