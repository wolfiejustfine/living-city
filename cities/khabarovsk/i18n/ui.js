import {english,about,online,offline} from './english.js';
import {preference} from './language.js';
import {englishName} from './places.js';

export const isEnglish=()=>document.documentElement.lang==='en';
export const t=s=>isEnglish()&&Object.hasOwn(english,s)?english[s]:s;
export const place=s=>isEnglish()?englishName(s):s;

// Capture originals once, before the viewer appends live reports or search results.
// Text data never goes through innerHTML and switching preserves button listeners.
export function bindLanguage(){
  const initial=[],buttons=document.querySelectorAll('[data-locale]');
  const intro=document.querySelector('#aboutText');
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  for(let n=walker.nextNode();n;n=walker.nextNode()){
    if(n.parentElement.closest('script,style,pre,#boot,[data-locale]'))continue;
    const ru=n.data,key=ru.trim();
    const en=n.parentElement===intro?about+(__PAGES__?online:offline):english[key];
    if(typeof en==='string')initial.push([n,'data',ru,ru.replace(key,en)]);
  }
  for(const el of document.querySelectorAll('[aria-label],[title],[placeholder]')){
    for(const attr of ['aria-label','title','placeholder']){
      const node=el.getAttributeNode(attr);
      if(node&&Object.hasOwn(english,node.value))initial.push([node,'value',node.value,english[node.value]]);
    }
  }
  const description=document.querySelector('meta[name=description]');
  if(description)initial.push([description,'content',description.content,'Explore Khabarovsk in the Russian Far East in 3D. Follow the Amur River, take a guided tour and see local weather and transport.']);
  function apply(lang){
    document.documentElement.lang=lang;
    document.title=t('Живой Хабаровск')+' · Living City';
    for(const [node,key,ru,en] of initial)node[key]=isEnglish()?en:ru;
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.locale===lang));
  }
  apply(document.documentElement.lang);
  for(const button of buttons)button.onclick=()=>{
    const lang=button.dataset.locale;
    try{localStorage.setItem(preference,lang)}catch{}
    if(/^https?:$/.test(location.protocol)){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    apply(lang);
    window.dispatchEvent(new Event('citylanguage'));
  };
}
