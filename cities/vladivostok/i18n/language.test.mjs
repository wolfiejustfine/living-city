import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chooseLanguage} from './language.js';
import {indexPlace,lookup,englishName} from './places.js';
import {words} from './ui.js';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('language priority and fallbacks',()=>{
 assert.equal(chooseLanguage('en','ru',['ru-RU']),'en');
 assert.equal(chooseLanguage('bad','ru',['en-GB']),'ru');
 assert.equal(chooseLanguage(null,null,['sv-SE','ru-RU']),'ru');
 assert.equal(chooseLanguage(null,null,['de']),'en');
});
test('bilingual UI, labels, guide and exact target alignment',()=>{
 const html=read('offline/map.html'),c=JSON.parse(read('city.json')),r=JSON.parse(read('tours.json')).tours[0];
 for(const [,key] of html.matchAll(/data-(?:label|i)="([^"]+)"/g))assert.ok(words[key]?.every(Boolean),key);
 for(const [name] of c.places)assert.doesNotMatch(englishName(name),/[а-яё]/i);
 for(const {n,x,z,t,en} of r.stops){
   const p=new Map(c.places).get(n);assert.equal(x,p.x);assert.equal(z,p.z);
   assert.ok(t.length>30&&en.length>30);assert.doesNotMatch(en,/[а-яё]/i);
 }
});
test('Russian, English and romanized queries',()=>{
 const data=JSON.parse(read('city.json')).places.map(([n])=>indexPlace({n}));
 for(const [q,n] of [['golden bridge','Золотой мост'],['ЗОЛОТОЙ МОСТ','Золотой мост'],['zolotoy most','Золотой мост'],['Russky Bridge','Русский мост'],['русский мост','Русский мост'],['Вокзал','Железнодорожный вокзал'],['railway','Железнодорожный вокзал']])assert.equal(lookup(data,q,1)[0]?.n,n,q)
});
