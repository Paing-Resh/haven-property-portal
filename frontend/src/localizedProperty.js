import {demoProperties} from './demo.js';
const districts={
 Bahan:'ဗဟန်း',Mayangone:'မရမ်းကုန်း',Sanchaung:'စမ်းချောင်း',Yankin:'ရန်ကင်း',Kamayut:'ကမာရွတ်',Hlaing:'လှိုင်',
 Chanayethazan:'ချမ်းအေးသာစံ',Chanmyathazi:'ချမ်းမြသာစည်',Aungmyethazan:'အောင်မြေသာစံ',Amarapura:'အမရပူရ',Pyigyidagun:'ပြည်ကြီးတံခွန်',Mahaaungmyay:'မဟာအောင်မြေ'
};
const titles={
 'Garden View Residence':'ဥယျာဉ်မြင်ကွင်း နေအိမ်',
 'Modern City Apartment':'ခေတ်မီ မြို့ပြတိုက်ခန်း',
 'Skyline Condo':'မြို့ရှုခင်း ကွန်ဒို',
 'Contemporary Family House':'ခေတ်မီ မိသားစုအိမ်',
 'Bright Corner Residence':'အလင်းရသော ထောင့်အိမ်',
 'Quiet Garden Home':'ဆိတ်ငြိမ်သော ဥယျာဉ်အိမ်'
};
const cities={Yangon:'ရန်ကုန်',Mandalay:'မန္တလေး'};
const types={apartment:'တိုက်ခန်း',condo:'ကွန်ဒို',house:'အိမ်',land:'မြေကွက်'};
export function localizeProperty(p,lang){
 if(lang!=='my')return p;
 const original=demoProperties.find(item=>item.id===p.id);
 const township=districts[p.township]||p.township;
 const city=cities[p.city]||p.city;
 let title=p.title,description=p.description,address=p.address;
 if(original&&p.title===original.title){
  const prefix=p.title.split(' in ')[0];
  title=(titles[prefix]||prefix)+'၊ '+township;
 }
 if(original&&p.description===original.description){
  description=township+'မြို့နယ်ရှိ '+(types[p.type]||p.type)+'ကို စနစ်တကျ ဒီဇိုင်းရေးဆွဲထားပါသည်။ ကျယ်ဝန်းသော နေရာများ၊ သဘာဝအလင်းရောင်နှင့် အနီးအနားရှိ ဆိုင်များ၊ နေ့စဉ်လိုအပ်သော ဝန်ဆောင်မှုများသို့ သွားလာရလွယ်ကူမှုတို့ကို ခံစားနိုင်ပါသည်။';
 }
 if(original&&p.address===original.address)address=township+'၊ '+city;
 return {...p,title,description,address,city,township};
}
