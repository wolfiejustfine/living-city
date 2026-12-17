import {tileStore} from './ranges.js';
const {bytes,plan}=tileStore(MAP_FILES,(path,options)=>fetch(new URL(path,import.meta.url),options));
function unpack(data) {
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')));
}
export async function localFetch(url) { return unpack(await bytes(url)); }
localFetch.plan=plan;
const src = 'const fetch = async b => (' + unpack.toString() + ')(b);\n' + __WORKER__;
const workerUrl = URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
export class LocalWorker extends Worker {
  constructor() { super(workerUrl,{type:'module'}); }
  async postMessage({id,url}) {
    try {
      const data = await bytes(url);
      super.postMessage({id,url:data},[data]);
    } catch (e) {
      this.dispatchEvent(new MessageEvent('message',{data:{id,error:String(e)}}));
    }
  }
}
