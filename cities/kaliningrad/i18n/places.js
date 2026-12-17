import views from '../views.json' with {type:'json'};
export const names=Object.fromEntries(views.map(v=>[v.n,v.name]));
Object.assign(names,{'Калининград':'Kaliningrad','Кнайпхоф':'Kneiphof','Старая Преголя':'Old Pregolya','Новая Преголя':'New Pregolya','Вольная гавань':'Volnaya Harbour','Октябрьский':'Oktyabrsky','Ленинский проспект':'Leninsky Avenue','улица Канта':'Kanta Street','Октябрьская улица':'Oktyabrskaya Street','Верхний пруд':'Upper Pond','Нижний пруд':'Lower Pond','Музей изобразительных искусств':'Museum of Fine Arts','Собор Христа Спасителя':'Cathedral of Christ the Saviour'});
const aliases=Object.fromEntries(views.map(v=>[v.n,v.alias||'']));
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
  'остров':'Island','парк':'Park','сквер':'Park','район':'District','мост':'Bridge','озеро':'Lake','протока':'Channel','бухта':'Bay','мыс':'Cape','залив':'Bay'};
export function englishName(s){
  if(Object.hasOwn(names,s))return names[s];
  const parts=s.trim().split(/\s+/);
  if(parts.length>1){
    const first=types[parts[0].toLowerCase()],last=types[parts.at(-1).toLowerCase()];
    if(first||last)return romanize((first?parts.slice(1):parts.slice(0,-1)).join(' '))+' '+(first||last);
  }
  return romanize(s);
}
export const norm=s=>s.toLowerCase().replace(/[öó]/g,'o').replace(/[ü]/g,'u').replace(/[ёë]/g,'е').replace(/['’ʼъь]/g,'').replace(/[^a-zа-я0-9]+/g,' ').trim();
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
