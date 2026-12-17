// The same gzip reader runs on the page and in the original tile decoder worker.
function unpack(s) {
  if (!s) return new Response(null, {status:404});
  const raw = atob(s), bytes = new Uint8Array(raw.length);
  for (let i=0; i<raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')));
}
const key = url => url.split('?')[0].split('/city/').pop();
export async function localFetch(url) { return unpack(MAP_FILES[key(url)]); }
const src = 'const fetch = async s => (' + unpack.toString() + ')(s);\n' + __WORKER__;
const workerUrl = URL.createObjectURL(new Blob([src],{type:'text/javascript'}));
export class LocalWorker extends Worker {
  constructor() { super(workerUrl,{type:'module'}); }
  postMessage({id,url}) { super.postMessage({id,url:MAP_FILES[key(url)]}); }
}
