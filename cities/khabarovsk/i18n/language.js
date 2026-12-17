// Keep a language preference across cities, including when a link overrides it for one visit.
export const preference='living-city.language';
export function chooseLanguage(query,saved,languages){
  for(const lang of [query,saved])if(lang==='ru'||lang==='en')return lang;
  for(const locale of languages){
    const lang=locale.toLowerCase().split(/[-_]/)[0];
    if(lang==='ru'||lang==='en')return lang;
  }
  return 'en';
}
export function initialize(){
  let saved;
  try{saved=localStorage.getItem(preference)}catch{}
  const query=new URL(location.href).searchParams.get('lang');
  document.documentElement.lang=chooseLanguage(query,saved,navigator.languages||[navigator.language]);
}
