import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chooseLanguage} from './language.js';
import {names,englishName,indexPlace,lookup} from './places.js';
import {stops,notes} from './guide.js';
import {english} from './english.js';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const city=JSON.parse(read('city.json'));
test('link overrides saved language, then browser preferences and English fallback',()=>{
  assert.equal(chooseLanguage('en','ru',['ru-RU']),'en');
  assert.equal(chooseLanguage('fr','ru',['en-GB']),'ru');
  assert.equal(chooseLanguage(null,null,['de','ru-RU','en-US']),'ru');
  assert.equal(chooseLanguage(null,null,['EN_us','ru']),'en');
  assert.equal(chooseLanguage(null,null,['ja']),'en');
});
test('all viewpoints, stops and model notes have English copy',()=>{
  for(const [name] of city.places)assert.ok(names[name],name);
  for(const tour of JSON.parse(read('tours.json')).tours){
    for(const {n} of tour.stops)assert.ok(stops[n]&&names[n],n);
  }
  for(const [,name] of read('landmarks/index.js').matchAll(/\{name:'([^']+)'/g))assert.ok(notes[name],name);
  for(const text of [...Object.values(names),...Object.values(stops),...Object.values(notes)])assert.doesNotMatch(text,/[а-яё]/i);
});
test('street types, Cyrillic and Latin names and acronyms',()=>{
  assert.equal(englishName('улица Пушкина'),'Pushkina Street');
  assert.equal(englishName('Первый переулок'),'Pervyy Lane');
  assert.equal(englishName('ХГУ'),'KHGU');
  assert.equal(englishName('Мирное'),'Mirnoye');
  assert.equal(englishName('constructor'),'constructor');
});
test('the same search index works in both languages and keeps original camera keys',()=>{
  const street='улица Муравьёва-Амурского';
  const idx=[...city.places.map(([n])=>({n})),{n:street},{n:street}].map(indexPlace);
  for(const q of ['муравьева','МУРАВЬЁВА','Muravyova-Amurskogo','street muravyeva']){
    assert.deepEqual(lookup(idx,q,10).map(p=>p.n),[street]);
  }
  assert.equal(lookup(idx,'arena erofey',1)[0].n,'Арена «Ерофей»');
  assert.equal(lookup(idx,'KHV',1)[0].n,'Аэропорт Новый');
  assert.equal(lookup(idx,'Амурский мост',1)[0].en,'Khabarovsk Bridge');
  assert.equal(lookup(idx,'',city.places.length).length,city.places.length);
});
test('transport template strings stay in sync with the English dictionary',()=>{
  const html=read('pages/live.html');
  for(const [,part] of html.matchAll(/>([^<>]+)</g)){
    if(/[а-яё]/i.test(part))assert.ok(english[part.trim()],part);
  }
});
test('the About dialog links only the localized author name to the configured profile',()=>{
  const credit=read('offline/map.html').match(/<small>Living City · <a ([^>]+)>([^<]+)<\/a><\/small>/);
  assert.ok(credit);
  assert.equal(credit[2],city.by.name);
  assert.equal(english[credit[2]],'Alan Kodzaev');
  assert.equal(credit[1].match(/href="([^"]+)"/)[1],city.by.url);
  assert.match(credit[1],/target="_blank"/);
  assert.match(credit[1],/rel="noopener/);
});
