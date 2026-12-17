// Fixed geographic and carrier scope. Do not relay arbitrary URLs or raw aircraft identifiers.
const source='https://api.adsb.lol/v2/point/48.53/135.19/15';
const airlines=/^(AFL|SDM|SHU|SBI|SVR|UTA|RWZ|SYL|TYA|RLU|NWS|DMU|KAR|YAK|AGU|GLP|CHH|CCA|CSN|CES|CQH|CSC|AHY|UZB|KZR|THA|VJC|AZV|RSY|KAM|ABG|PBD|BRU|MGL|ABW|AZS|SNG|LLM|HVN|CXA|KAL|AAR|JAL|ANA|UAE|THY|QTR|KTK|KJC|VDA|KHV)\d{1,4}[A-Z]?$/;
const options={'Access-Control-Allow-Origin':'https://wolfiejustfine.github.io','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'};
let memo, inFlight;
async function load() {
  const r=await fetch(source,{signal:AbortSignal.timeout(10000),headers:{Accept:'application/json'}});
  if(!r.ok) throw Error('provider '+r.status);
  const d=await r.json(), now=d.now>1e12?d.now:d.now*1000;
  if(!Number.isFinite(now)||!Array.isArray(d.ac)||Math.abs(Date.now()-now)>240000)throw Error('provider data');
  const flights=[];
  for(const a of d.ac){
    const flight=String(a.flight||'').trim();
    if(!airlines.test(flight)||a.dbFlags&13||!/^([0-9a-f]{6})$/i.test(a.hex)||/^(C|A7)/.test(a.category)||/^tisb/.test(a.type))continue;
    if(/military|police|government|medical|rescue|ambulance|air force/i.test(a.ownOp))continue;
    if(!(a.lat>=48.325&&a.lat<=48.599&&a.lon>=134.955&&a.lon<=135.239))continue;
    const age=a.seen_pos;
    if(!Number.isFinite(age)||age<0||age>60)continue;
    const alt=a.alt_baro==='ground'?0:Math.round(a.alt_baro*0.3048);
    if(!Number.isFinite(alt)||alt<0||alt>15000)continue;
    flights.push({flight,lat:a.lat,lon:a.lon,t:Math.round(now-age*1000),alt,heading:a.track??null});
  }
  return {time:now,flights,source:'https://www.adsb.lol/',license:'https://opendatacommons.org/licenses/odbl/1-0/'};
}
async function report(request,ctx){
  if(!memo||Date.now()-memo.stamp>180000){
    if(!inFlight)inFlight=load().then(data=>({data,stamp:Date.now()})).catch(err=>{console.error(String(err));return {data:null,stamp:Date.now()}}).finally(()=>{inFlight=null});
    memo=await inFlight;
  }
  const ttl=Math.max(1,180-Math.floor((Date.now()-memo.stamp)/1000));
  const res=Response.json(memo.data||{error:'source unavailable'},{headers:{...options,'Cache-Control':'public, max-age='+ttl},status:memo.data?200:503});
  return res;
}
export default { async fetch(request,env,ctx){
  const path=new URL(request.url).pathname;
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:options});
  if(path==='/')return Response.json({city:'Хабаровск',description:'Снимки положения гражданских рейсов в границах карты. Время в миллисекундах UTC. Нулевое число рейсов не гарантирует отсутствие полётов.',map:'https://wolfiejustfine.github.io/living-city/',source:'https://www.adsb.lol/',license:'ODbL 1.0',endpoint:'/air.json',intervalSeconds:180},{headers:options});
  if(path!=='/air.json')return new Response(null,{status:404,headers:options});
  return report(request,ctx);
}};
