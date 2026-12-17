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
test('Two languages, view ids and matching poses',()=>{
 const html=read('offline/map.html'),c=JSON.parse(read('city.json')),views=JSON.parse(read('views.json'));
 for(const [,key] of html.matchAll(/data-(?:label|i)="([^"]+)"/g))assert.ok(words[key]?.every(Boolean),key);
 assert.deepEqual(c.places.map(([n])=>n),views.map(v=>v.n));
 assert.equal(views.length,new Set(views.map(v=>v.id)).size);
 for(const [,id] of html.matchAll(/data-go="([^"]+)"/g))assert.ok(views.find(v=>v.id===id));
 for(const {id,n,t,en,name} of views){
   assert.match(id,/^[a-z0-9-]+$/);assert.equal(englishName(n),name);
   assert.ok(t.length>30&&en.length>30);assert.doesNotMatch(en+name,/[а-яё]/i);
 }
});
test('Russian, English and romanized queries',()=>{
 const data=JSON.parse(read('city.json')).places.map(([n])=>indexPlace({n}));
 for(const [q,n] of [['медовый','Медовый мост'],['HONEY','Медовый мост'],['medovyy','Медовый мост'],['Кнайпхоф','Остров Канта'],['Kant','Остров Канта'],['Königsberg Cathedral','Кафедральный собор'],['порт','Морской торговый порт'],['Pregel','Преголя'],['Pregolya','Преголя'],['Двухъярусный','Двухъярусный мост']])assert.equal(lookup(data,q,1)[0]?.n,n,q)
});
