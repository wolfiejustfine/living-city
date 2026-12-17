export const names={
'Подводная лодка С-56':'S-56 Submarine','Арка Цесаревича':'Tsesarevich Arch',
'Владивосток':'Vladivostok','Золотой мост':'Golden Bridge','Русский мост':'Russky Bridge',
'Золотой Рог':'Golden Horn Bay','Босфор Восточный':'Eastern Bosphorus','Амурский залив':'Amur Bay',
'Уссурийский залив':'Ussuri Bay','Русский':'Russky Island','остров Русский':'Russky Island',
'Спортивная гавань':'Sportivnaya Harbour','Железнодорожный вокзал':'Vladivostok Railway Station',
'Морской вокзал':'Marine Passenger Terminal','Орлиное Гнездо':'Eagle’s Nest Hill',
'Токаревский маяк':'Tokarevsky Lighthouse','Токарёвский маяк':'Tokarevsky Lighthouse',
'Приморская сцена Мариинского театра':'Primorsky Stage of the Mariinsky Theatre',
'Приморский океанариум':'Primorsky Aquarium','Светланская улица':'Svetlanskaya Street',
'улица Светланская':'Svetlanskaya Street','Центральная площадь':'Central Square',
'Набережная Цесаревича':'Tsesarevich Embankment','Панорама города':'City panorama',
'бухта Аякс':'Ajax Bay','Аякс':'Ajax Bay','ДВФУ':'FEFU','Океанский проспект':'Okeansky Avenue'
};
const aliases={
'Подводная лодка С-56':'с56 s56 c56 c 56 подлодка музей submarine',
'Арка Цесаревича':'николаевские триумфальные ворота арка цесаревича nicholas triumphal arch tsarevich',
'Золотой мост':'zolotoy zolotoi most golden horn bridge золотой рог',
'Золотой Рог':'zolotoy rog zolotoi бухта',
'Русский мост':'russkiy russkii russky russian bridge остров',
'Токаревский маяк':'маяк эгершельд tokarev tokarevsky tokarevskiy mayak',
'Железнодорожный вокзал':'вокзал владивосток train station railway trans siberian транссиб',
'Орлиное Гнездо':'сопка орлиное гнездо orlinoye gnezdo eagle nest hill',
'Приморская сцена Мариинского театра':'мариинка театр оперы и балета mariinsky theater',
'Центральная площадь':'борцов за власть советов революции',
'Спортивная гавань':'sportivnaya harbor спортивная набережная',
'Приморский океанариум':'остров русский russky island oceanarium'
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
