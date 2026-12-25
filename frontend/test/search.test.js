import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filterProperties} from '../src/search.js';
const properties=[
 {id:1,purpose:'sale',city:'Yangon',township:'Bahan',title:'Garden home',price:200,createdAt:'2026-01-01'},
 {id:2,purpose:'rent',city:'Mandalay',township:'Amarapura',title:'City condo',price:100,createdAt:'2026-02-01'},
 {id:3,purpose:'sale',city:'Yangon',township:'Sanchaung',title:'City house',price:300,createdAt:'2026-03-01'}
];
test('filters across city, purpose, keyword and price',()=>{
 assert.deepEqual(filterProperties(properties,{purpose:'sale',city:'Yangon',keyword:' CITY ',min:'250'}).map(p=>p.id),[3]);
 assert.deepEqual(filterProperties(properties,{township:'amarapura'}).map(p=>p.id),[2]);
});
test('sorts without changing the source',()=>{
 assert.deepEqual(filterProperties(properties,{sort:'low'}).map(p=>p.id),[2,1,3]);
 assert.deepEqual(filterProperties(properties,{sort:'recent'}).map(p=>p.id),[3,2,1]);
 assert.deepEqual(properties.map(p=>p.id),[1,2,3]);
});
