import {demoProperties} from './demo.js';
import translations from './locales/my.json';

export function localizeProperty(p,lang){
 if(lang!=='my')return p;
 const original=demoProperties.find(item=>item.id===p.id);
 const township=translations.townships[p.township]||p.township;
 const city=translations.cities[p.city]||p.city;
 let title=p.title,description=p.description,address=p.address;
 if(original&&p.title===original.title){
  const prefix=p.title.split(' in ')[0];
  title=(translations.propertyTitles[prefix]||prefix)+'၊ '+township;
 }
 if(original&&p.description===original.description){
  const values={township,type:translations.propertyTypes[p.type]||p.type};
  description=translations.sampleDescription.replace(/\{(township|type)\}/g,(_,key)=>values[key]);
 }
 if(original&&p.address===original.address)address=township+'၊ '+city;
 return {...p,title,description,address,city,township};
}
