// Download each pack once and transfer only the requested tile to a worker.
const cache = new Map();
async function bytes(url) {
  const key = url.split('?')[0].split('/city/').pop();
  const entry = MAP_FILES.index[key];
  if (!entry) throw Error('Unknown tile '+key);
  const [id,offset,n] = entry;
  if (!cache.has(id)) {
    const pending = fetch(new URL(MAP_FILES.packs[id],import.meta.url))
      .then(r=>{if (!r.ok) throw Error('HTTP '+r.status); return r.arrayBuffer();})
      .catch(e=>{cache.delete(id);throw e;});
    cache.set(id,pending);
  }
  const pack = await cache.get(id);
  if (pack.byteLength < offset+n) { cache.delete(id); throw Error('Truncated pack'); }
  return pack.slice(offset,offset+n);
}
function unpack(data) {
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')));
}
export async function localFetch(url) { return unpack(await bytes(url)); }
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
