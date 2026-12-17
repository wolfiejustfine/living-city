import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

// Group compressed tiles by neighbourhood and level of detail. The index lives
// in the app, so there is no extra round trip before the terrain starts loading.
export function publish(out, here, entries, html, app, city) {
  const hash = bytes => createHash('sha256').update(bytes).digest('hex').slice(0,16);
  mkdirSync(join(out,'data'),{recursive:true});
  const packs = [], index = {};
  let chunks = [], size = 0;
  function flush() {
    if (!size) return;
    const data = Buffer.concat(chunks), path = 'data/'+hash(data)+'.bin';
    writeFileSync(join(out,path),data);
    packs.push(path);
    chunks = []; size = 0;
  }
  function add(key) {
    const data = Buffer.from(entries[key],'base64');
    if (size + data.length > 640 * 1024) flush();
    index[key] = [packs.length,size,data.length];
    chunks.push(data);
    size += data.length;
  }
  for (const key of Object.keys(entries).filter(k=>!k.includes('/'))) add(key);
  flush();
  for (const kinds of ['fl','g','bm','t']) {
    const keys = Object.keys(entries).filter(k=>k[1]==='/' && kinds.includes(k[0]));
    const group = key => {
      const [x,y] = key.slice(2,-4).split('_').map(Number);
      return [Math.floor(y/4),Math.floor(x/4),y,x];
    };
    keys.sort((a,b)=>{
      const u=group(a), v=group(b);
      return u[0]-v[0] || u[1]-v[1] || u[2]-v[2] || u[3]-v[3];
    });
    for (const key of keys) add(key);
    flush();
  }
  if (Object.keys(index).length !== Object.keys(entries).length) throw Error('Unpacked tiles');
  const js = 'const MAP_FILES='+JSON.stringify({packs,index})+';\n'+app;
  const script = 'map-'+hash(js)+'.js';
  const base = 'https://wolfiejustfine.github.io/living-city/';
  writeFileSync(join(out,script),js);
  writeFileSync(join(out,'.nojekyll'),'');
  copyFileSync(join(here,'../static/media/social.jpg'),join(out,'social.jpg'));
  copyFileSync(join(here,'../boot.svg'),join(out,'skyline.svg'));
  const asset = name => readFileSync(join(here,'../pages/',name),'utf8');
  const page=html.replace('</style>',()=>asset('live.css')+'</style>')
    .replace('<header>', '<div id="tracks"></div><header>')
    .replace('<button data-sun="day"', '<button data-sun="now" aria-label="Сейчас" title="Текущее время и погода" aria-pressed="false"><i class="now-icon"></i>Сейчас</button><button data-sun="day"')
    .replace('<div id="boot">',()=>asset('live.html')+'<div id="boot">')
    .replace('</head>',`<link rel="icon" type="image/svg+xml" href="./skyline.svg">
<link rel="canonical" href="${base}">
<link rel="preload" href="./${packs[0]}" as="fetch" crossorigin>
<meta name="description" content="${city.description}">
<meta property="og:title" content="Живой Хабаровск · Living Khabarovsk">
<meta property="og:type" content="website">
<meta property="og:url" content="${base}">
<meta property="og:image" content="${base}social.jpg">
<meta property="og:image:alt" content="Панорама набережной Хабаровска с Амура">
<meta property="og:description" content="${city.description}">
<meta name="theme-color" content="#14222b">
</head>`)
    .replace('Автономная 3D-карта','Интерактивная 3D-карта')
    .replace('Внешние источники погоды и транспорта в этом файле отключены.', '«Сейчас» показывает освещение по времени Хабаровска и модель погоды Open-Meteo. Остальные режимы меняют освещение и погоду вручную. Нажмите на часы, чтобы увидеть источники и время обновления по Хабаровску. Метки транспорта показывают последние полученные позиции. Снимки зависят от покрытия приёмниками. Отсутствие меток не означает, что движения нет. Для самолётов высота на карте сжата. Данные рейсов © adsb.lol (ODbL), погода © Open-Meteo (CC BY 4.0).')
    .replace('<!-- bundle -->',`<script type="module" src="./${script}" onerror="document.querySelector('#retry').hidden=false;document.querySelector('#boot p').textContent=document.documentElement.lang==='en'?'The map could not load. Check your connection and reload.':'Не удалось загрузить карту. Проверьте соединение и обновите страницу.'"></script>`);
  writeFileSync(join(out,'index.html'),page);
  console.log(out, packs.length,'packs',Object.keys(index).length,'assets');
}
