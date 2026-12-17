// The same gzip reader runs on the page and in the original tile decoder worker.
function unpack(s) {
  if (!s) return new Response(null, {status:404});
  const raw = atob(s), bytes = new Uint8Array(raw.length);
  for (let i=0; i<raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')));
}
const key = url => url.split('?')[0].split('/city/').pop();
export async function localFetch(url) { return unpack(MAP_FILES[key(url)]); }
// Some browsers block module workers opened from file:// when offline.
// Decode the embedded data directly, keeping the engine's asynchronous API.
import {decodeTile} from '../../../web/src/engine/codec.ts';
export class LocalWorker {
  async postMessage({id,url}){
    try{
      const data=await localFetch(url);
      if(!data.ok)throw Error('Missing local tile');
      const {head,s}=decodeTile(await data.arrayBuffer());
      const bytes=Object.values(s).reduce((sum,array)=>sum+array.byteLength,0);
      this.onmessage({data:{id,head,s,bytes}});
    }catch(error){this.onmessage({data:{id,error:String(error)}})}
  }
}
