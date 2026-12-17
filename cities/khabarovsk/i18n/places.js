// Display names are separate from the keys used by saved camera poses and tours.
export const names={
  'Памятник Муравьёву-Амурскому':'Muravyov-Amursky Monument',
  'Речной вокзал':'River Terminal',
  'Дом правительства края':'Khabarovsk Krai Government Building',
  'Платинум Арена':'Platinum Arena',
  'Терминал аэропорта Хабаровск':'Khabarovsk Airport Terminal',
  'Хабаровск':'Khabarovsk','Амур':'Amur River','Панорама с Амура':'Skyline from the Amur',
  'Хабаровский мост':'Khabarovsk Bridge','Амурский утёс':'Amur Cliff',
  'Гродековский музей':'Grodekov Regional Museum','Успенский собор':'Assumption Cathedral',
  'Спасо-Преображенский собор':'Transfiguration Cathedral','Арена «Ерофей»':'Yerofey Arena',
  'Площадь Ленина':'Lenin Square','Городские пруды':'City Ponds','Площадь Славы':'Glory Square',
  'Вокзал Хабаровск-1':'Khabarovsk-1 Railway Station','Аэропорт Новый':'Khabarovsk Airport (Novy)',
  'Весь город':'City overview','Хабаровск-1':'Khabarovsk-1','Амурский Утëс':'Amur Cliff',
  'Ерофей-Арена':'Yerofey Arena','Спасо-Преображенский кафедральный собор':'Transfiguration Cathedral',
  'улица Муравьёва-Амурского':'Muravyova-Amurskogo Street','улица Карла Маркса':'Karl Marx Street',
  'улица Ленина':'Lenin Street','улица Шевченко':'Shevchenko Street',
  'Уссурийский бульвар':'Ussuri Boulevard','Амурский бульвар':'Amur Boulevard',
  'площадь Ленина':'Lenin Square','площадь Славы':'Glory Square','Соборная площадь':'Cathedral Square',
  'Северный микрорайон':'Severny District','Южный микрорайон':'Yuzhny District',
  'парк «Динамо»':'Dynamo Park','Стадион имени Ленина':'Lenin Stadium'
};
const aliases={
  'Хабаровский мост':'Amur bridge Amursky most Амурский мост',
  'Амурский утёс':'Amursky Utyos Amurskiy Utes',
  'Гродековский музей':'Grodekov museum',
  'Успенский собор':'Dormition Cathedral Uspensky Cathedral',
  'Спасо-Преображенский собор':'Spaso Preobrazhensky Cathedral Spaso Preobrazhenskiy Sobor',
  'Арена «Ерофей»':'Erofey Arena Arena Erofey Arena Yerofey Yerofei',
  'Вокзал Хабаровск-1':'railroad station train station Khabarovsk railway station',
  'Аэропорт Новый':'KHV Novyy аэропорт Хабаровск',
  'улица Муравьёва-Амурского':'Muravyov Amursky Muraviev Amursky Muravyeva Amurskogo Muraveva Amurskogo',
  'Площадь Славы':'Square of Glory'
};
const letters=Object.fromEntries([...'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,
  ['a','b','v','g','d','e','yo','zh','z','i','y','k','l','m','n','o','p','r','s','t','u','f','kh','ts','ch','sh','shch','','y','','e','yu','ya'][i]]));
export function romanize(s){
  return s.replace(/[а-яёë]+/gi,word=>{
    const chars=[...word.toLowerCase().replaceAll('ë','ё')];
    const caps=word.length>1&&word.toUpperCase()===word;
    return chars.map((c,i)=>{
      const part=c==='е'&&(!i||'аеёиоуыэюяьъ'.includes(chars[i-1]))?'ye':letters[c];
      return caps?part.toUpperCase():word[i]!==word[i].toLowerCase()?part.charAt(0).toUpperCase()+part.slice(1):part;
    }).join('');
  });
}
const types={__proto__:null,'улица':'Street','переулок':'Lane','шоссе':'Highway','бульвар':'Boulevard','площадь':'Square',
  'проспект':'Avenue','проезд':'Drive','набережная':'Embankment','тупик':'Cul-de-sac','микрорайон':'District',
  'остров':'Island','парк':'Park','сквер':'Park','район':'District','мост':'Bridge','озеро':'Lake','протока':'Channel'};
export function englishName(s){
  if(Object.hasOwn(names,s))return names[s];
  const parts=s.trim().split(/\s+/);
  if(parts.length>1){
    const first=types[parts[0].toLowerCase()],last=types[parts.at(-1).toLowerCase()];
    if(first||last)return romanize((first?parts.slice(1):parts.slice(0,-1)).join(' '))+' '+(first||last);
  }
  return romanize(s);
}
export const norm=s=>s.toLowerCase().replace(/[ёë]/g,'е').replace(/['’ʼъь]/g,'').replace(/[^a-zа-я0-9]+/g,' ').trim();
export function indexPlace(p){
  const en=englishName(p.n);
  const fields=[p.n,en,romanize(p.n),romanize(norm(p.n)),Object.hasOwn(aliases,p.n)?aliases[p.n]:''].map(norm);
  return {...p,en,key:fields[0],search:fields.join(' ')};
}
export function lookup(index,q,limit){
  const tokens=norm(q).split(' '),seen=new Set(),results=[];
  for(const p of index){
    if(seen.has(p.key)||!tokens.every(t=>p.search.includes(t)))continue;
    seen.add(p.key);results.push(p);
    if(results.length>=limit)break;
  }
  return results;
}
