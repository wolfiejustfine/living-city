// Bundle the existing renderer and baked data into a local file, without the live server.
// From the repository root: node cities/kaliningrad/offline/export.mjs [output.html]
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
  throw new Error('Bake Kaliningrad before exporting.');
const bundle = async (entry, options = {}) => (await build({
  entryPoints: [entry], write: false, bundle: true, minify: true,
  format: 'esm', charset: 'utf8', target: 'es2022', define: { __CITY__: JSON.stringify(city) }, ...options
})).outputFiles[0].text;
const worker = await bundle(join(root, 'web/src/engine/tile.worker.ts'));
const app = await bundle(join(here, 'map.js'), {
  plugins: [{ name: 'local-tiles', setup(b) {
    // Reserve room for both the lighting selector and the places dock.
    b.onLoad({filter: /[\\/]ui[\\/]labels\.ts$/},({path})=>({
       loader:'ts',contents:read(path).replace("['.feedbox', '.panel', '.drawer']","['#skystrip', '#dock', '.panel', '.drawer']")
    }));
    // Unify the river and estuary colours. Visual styling only.
    b.onLoad({filter: /[\\/]engine[\\/]water\.ts$/}, ({path}) => {
      const code=read(path);
      if(!code.includes('vec3 wc=mix('))throw Error('Check water shader');
      return {loader:'ts',contents:code.replace(/vec3 wc=mix\(.+;/,
        'vec3 wc=mix(vec3(.035,.185,.217),vec3(.014,.175,.218),smoothstep(.0,.20,sd)); wc=mix(wc,vec3(.009,.067,.135),smoothstep(.14,.95,sd)); if(uInland>.5)wc=vec3(.035,.18,.218);')};
    });
    // The Boston edge fade hides even subjects a few metres away near the edge.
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
    // Subdivide the water plane to avoid depth errors on software WebGL at close range.
    b.onLoad({filter: /[\\/]engine[\\/]tiles\.ts$/}, ({path}) => {
      // Keep the 800 m visibility test and all LOD thresholds. On smaller GPUs
      // only prefetch an extra 100 m of tiles beyond the visible envelope.
      const source=read(path).replace('PlaneGeometry(260000, 260000, 1, 1)','PlaneGeometry(40000, 40000, 160, 160)');
      if(!source.includes('sph.radius = 1500;'))throw Error('Review prefetch radius');
      const sphere='sph.radius = 3000;\n';
      if(!source.includes(sphere.trim())||!source.includes('if (!frustum.intersectsSphere(sph)) continue;'))throw Error('Review far geometry');
      const adjusted=source.replace('if (!frustum.intersectsSphere(sph)) continue;',
        'if (!frustum.intersectsSphere(sph) || !farVisible(frustum,cx,cz)) continue;').replace('sph.radius = 1500;', 'sph.radius = q <= .56 ? 900 : 1500;');
      return {loader:'ts',contents:"import {farVisible} from 'river-visibility';import { LocalWorker as Worker, localFetch as fetch } from 'tile-reader';\n"+adjusted};
    });
    b.onResolve({filter:/^river-visibility$/},()=>({path:join(here,'../pages/visibility.js')}));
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
  publish(resolve(process.argv[3] || 'release/kaliningrad'),here,entries,template,app,city);
} else {
  const out = resolve(process.argv[2] || 'release/Kaliningrad.html');
  const html = template.replace('<!-- bundle -->',()=>'<script type="module">\nconst MAP_FILES='+JSON.stringify(entries)+';\n'+app.replace(/<\/script/gi,'<\\/script')+'\n</script>');
  mkdirSync(dirname(out),{recursive:true});
  writeFileSync(out,html);
  console.log(relative(root,out),Object.keys(entries).length,'assets',Math.round(Buffer.byteLength(html)/1048576),'MiB');
}
