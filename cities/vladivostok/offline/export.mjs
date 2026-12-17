// Bundle the existing renderer and baked data into a local file, without the live server.
// From the repository root: node cities/vladivostok/offline/export.mjs [output.html]
import { build } from 'esbuild';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const web = process.argv[2] === '--pages';
const root = resolve(here, '../../..');
const tiles = join(resolve(root, process.env.TILES_DIR || 'web/public'), 'city');
const read = f => readFileSync(f, 'utf8');
const city = JSON.parse(read(join(here, '../city.json')));
const meta = JSON.parse(read(join(tiles, 'meta.json')));
if (meta.city !== city.id || meta.lat0 !== city.center.lat || meta.lon0 !== city.center.lon)
  throw new Error('Bake Vladivostok before exporting.');
const bundle = async (entry, options = {}) => (await build({
  entryPoints: [entry], write: false, bundle: true, minify: true,
  format: 'esm', charset: 'utf8', target: 'es2022', define: { __CITY__: JSON.stringify(city) }, ...options
})).outputFiles[0].text;
const worker = await bundle(join(root, 'web/src/engine/tile.worker.ts'));
const app = await bundle(join(here, 'map.js'), {
  plugins: [{ name: 'local-tiles', setup(b) {
    // The Boston edge fade hides even subjects a few metres away at Russky.
    // Keep its distant haze, but let close views see up to the actual tile boundary.
    b.onLoad({filter: /[\\/]engine[\\/]env\.ts$/}, ({path}) => {
      const code=read(path), start=code.indexOf('vec4 b=uHeightBox; float e='), end=code.indexOf('return mix(c,uFogCol',start);
      if(start<0||end<0)throw Error('Check edge fog shader');
      return {loader:'ts',contents:code.slice(0,start)+`
        vec2 q=wp.xz-uHeightBox.xy;
        vec2 edge=min(q,uHeightBox.zw-q);
        float margin=min(edge.x,edge.y);
        float width=mix(115.,2100.,smoothstep(1650.,6500.,d));
        f=max(f,1.-smoothstep(0.,width,margin));
      `+code.slice(end)};
    });
    b.onLoad({filter: /[\\/]engine[\\/]tiles\.ts$/}, ({path}) => ({
      loader: 'ts',
      contents: "import { LocalWorker as Worker, localFetch as fetch } from 'tile-reader';\n" + read(path)
    }));
    b.onResolve({filter: /^(tile-reader|\.\/reader\.js)$/}, () => ({path: join(here, web ? '../pages/reader.js' : 'reader.js')}));
  }}],
  define: { __PAGES__: JSON.stringify(web), __CITY__: JSON.stringify(city), __WORKER__: JSON.stringify(worker) }
});
const entries = {};
for (const k of ['meta.json','height.bin','shore.bin','places.json']) {
  entries[k] = (k.endsWith('.json') ? gzipSync(readFileSync(join(tiles,k))) : readFileSync(join(tiles,k+'.gz'))).toString('base64');
}
for (const [kind,list] of Object.entries(meta.tiles)) {
  for (const [x,y] of list) {
    const k = kind + '/' + x + '_' + y + '.bin';
    entries[k] = readFileSync(join(tiles,k+'.gz')).toString('base64');
  }
}
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const licenses = ['LICENSE','node_modules/three/LICENSE'].map(f=>esc(read(join(root,f)))).join('\n\n');
const language = await bundle(join(here,'../i18n/boot.js'),{format:'iife'});
const template = read(join(here,'map.html'))
  .replace('<!-- language -->',()=>'<script>'+language+'</script>')
  .replaceAll('<!-- skyline -->',()=>read(join(here,'../boot.svg')))
  .replace('<!-- licenses -->',()=>licenses);
if (web) {
  const { publish } = await import('../pages/pack.mjs');
  publish(resolve(process.argv[3] || 'release/vladivostok'),here,entries,template,app,city);
} else {
  const out = resolve(process.argv[2] || 'release/Vladivostok.html');
  const html = template.replace('<!-- bundle -->',()=>'<script type="module">\nconst MAP_FILES='+JSON.stringify(entries)+';\n'+app.replace(/<\/script/gi,'<\\/script')+'\n</script>');
  mkdirSync(dirname(out),{recursive:true});
  writeFileSync(out,html);
  console.log(relative(root,out),Object.keys(entries).length,'assets',Math.round(Buffer.byteLength(html)/1048576),'MiB');
}
