import React,{createContext,useContext,useState,useEffect} from 'react';
const my={
 'Home':'ပင်မစာမျက်နှာ','Buy':'ဝယ်ရန်','Rent':'ငှားရန်','Explore':'ရှာဖွေရန်','Demo workspace':'နမူနာလုပ်ငန်းခွင်','Sign in':'ဝင်ရောက်ရန်','Language':'ဘာသာစကား',
 'MYANMAR PROPERTY PORTAL':'မြန်မာ အိမ်ခြံမြေ အချက်အလက်ပေါ်တယ်',
 'Find a place to':'သင့်အတွက် နေရာတစ်ခု','call':'ကိုယ်ပိုင်','home.':'အိမ်လို့ ခေါ်နိုင်ဖို့',
 'Discover properties for sale and rent in Yangon and Mandalay.':'ရန်ကုန်နှင့် မန္တလေးရှိ ရောင်းရန်၊ ငှားရန် အိမ်ခြံမြေများကို ရှာဖွေပါ။',
 'Looking to':'လိုချင်သောအမျိုးအစား','City':'မြို့','Keyword':'ရှာဖွေမည့်စကားလုံး','Buy a property':'အိမ်ခြံမြေ ဝယ်ရန်','Rent a property':'အိမ်ခြံမြေ ငှားရန်','All purposes':'အားလုံး','All cities':'မြို့အားလုံး','Township or property name':'မြို့နယ် သို့မဟုတ် အိမ်ခြံမြေအမည်','Search':'ရှာဖွေပါ',
 'CURATED FOR YOU':'ရွေးချယ်တင်ပြမှု','Featured properties':'အထူးရွေးချယ်ထားသော အိမ်ခြံမြေများ','Explore a selection of homes across Myanmar.':'မြန်မာနိုင်ငံရှိ ရွေးချယ်ထားသော အိမ်များကို ကြည့်ရှုပါ။','View all properties':'အိမ်ခြံမြေအားလုံး ကြည့်ရန်','EXPLORE BY LOCATION':'တည်နေရာအလိုက် ရှာဖွေပါ','Discover the cities':'မြို့များအလိုက် ကြည့်ရှုပါ',
 'PROPERTY EXPLORER':'အိမ်ခြံမြေ ရှာဖွေခြင်း','Properties for sale and rent':'ရောင်းရန်နှင့် ငှားရန် အိမ်ခြံမြေများ','Properties for sale':'ရောင်းရန် အိမ်ခြံမြေများ','Properties for rent':'ငှားရန် အိမ်ခြံမြေများ',
 'Filters':'စစ်ထုတ်ရန်','Clear filters':'စစ်ထုတ်မှုများ ရှင်းရန်','Sort':'စီရန်','Recent':'နောက်ဆုံးတင်ထားသော','Price: low to high':'ဈေးနှုန်း နည်းမှများ','Price: high to low':'ဈေးနှုန်း များမှနည်း',
 'Property type':'အိမ်ခြံမြေ အမျိုးအစား','All types':'အမျိုးအစားအားလုံး','Township':'မြို့နယ်','Min price (MMK)':'အနည်းဆုံးဈေး (ကျပ်)','Max price (MMK)':'အများဆုံးဈေး (ကျပ်)',
 'No properties match your search. Try adjusting your filters.':'ရှာဖွေမှုနှင့် ကိုက်ညီသော အိမ်ခြံမြေမရှိပါ။ စစ်ထုတ်မှုများကို ပြင်ဆင်ကြည့်ပါ။','Previous':'ယခင်','Next':'နောက်','Loading property…':'အိမ်ခြံမြေကို ဖွင့်နေသည်…','Property not found':'အိမ်ခြံမြေ မတွေ့ပါ','Browse properties':'အိမ်ခြံမြေများ ကြည့်ရန်','← Back to results':'← ရလဒ်များသို့ ပြန်ရန်',
 'About this property':'အိမ်ခြံမြေ အကြောင်း','ASKING PRICE':'တောင်းဈေး','Contact owner':'ပိုင်ရှင်ကို ဆက်သွယ်ရန်','Myanmar Property Portal':'မြန်မာ အိမ်ခြံမြေ အချက်အလက်ပေါ်တယ်',
 'Apartment':'တိုက်ခန်း','Condo':'ကွန်ဒို','House':'အိမ်','Land':'မြေကွက်','Sale':'ရောင်းရန်','Yangon':'ရန်ကုန်','Mandalay':'မန္တလေး',
 'Back to home':'ပင်မစာမျက်နှာသို့ ပြန်ရန်','HAVEN PROPERTY PORTAL':'ဟေဗင် အိမ်ခြံမြေ ပေါ်တယ်','Welcome':'ကြိုဆိုပါတယ်','back.':'ပြန်လည်ဆုံတွေ့ရပြီ။','Explore your property workspace in Yangon and Mandalay.':'ရန်ကုန်နှင့် မန္တလေးရှိ သင့်အိမ်ခြံမြေ လုပ်ငန်းခွင်ကို ကြည့်ရှုပါ။',
 'ACCOUNT ACCESS':'အကောင့် ဝင်ရောက်မှု','Enter your account details to continue.':'ဆက်လက်ရန် အကောင့်အချက်အလက်များ ထည့်ပါ။','Email address':'အီးမေးလ်လိပ်စာ','Password':'စကားဝှက်','Enter your password':'စကားဝှက် ထည့်ပါ',
 'QUICK DEMO ACCESS':'နမူနာ အမြန်ဝင်ရောက်ရန်','Choose a role to explore the matching demo experience.':'နမူနာကို ကြည့်ရှုရန် အခန်းကဏ္ဍတစ်ခု ရွေးပါ။','Continue as Guest':'ဧည့်သည်အဖြစ် ဆက်ရန်','Browse published properties':'ထုတ်ပြန်ထားသော အိမ်ခြံမြေများ ကြည့်ရန်','Continue as Owner':'ပိုင်ရှင်အဖြစ် ဆက်ရန်','Create and manage listings':'စာရင်းများ ဖန်တီးစီမံရန်','Continue as Admin':'စီမံသူအဖြစ် ဆက်ရန်','Review listings and users':'စာရင်းနှင့် အသုံးပြုသူများကို ကြည့်ရှုရန်',
 'Account sign-in is not available in this local demo. Open the demo workspace to explore the portal.':'ဤနမူနာတွင် အကောင့်ဝင်ရောက်မှု မရရှိနိုင်ပါ။ နမူနာလုပ်ငန်းခွင်ကို ဖွင့်ကြည့်ပါ။',
 'Back to portal':'ပေါ်တယ်သို့ ပြန်ရန်','LOCAL DEMONSTRATION':'ဒေသတွင်း နမူနာ','Listing workspace':'စာရင်း စီမံခန်း','Changes are saved to the local SQLite database.':'ပြောင်းလဲမှုများကို ဒေသတွင်း SQLite တွင် သိမ်းဆည်းသည်။','Changes are saved in this browser while the demo API is unavailable.':'နမူနာ API မရရှိချိန်တွင် ဤဘရောက်ဇာ၌ သိမ်းဆည်းသည်။','Choose a demo view to explore the workflow.':'လုပ်ဆောင်ချက်များကို ကြည့်ရန် နမူနာမြင်ကွင်း ရွေးပါ။',
 'Demo view':'နမူနာမြင်ကွင်း','Owner':'ပိုင်ရှင်','Administrator':'စီမံသူ','Demo owner':'နမူနာပိုင်ရှင်','New listing':'စာရင်းအသစ်','Show all listings':'စာရင်းအားလုံး ပြရန်','Edit listing':'စာရင်း ပြင်ဆင်ရန်','Title':'ခေါင်းစဉ်','Purpose':'ရည်ရွယ်ချက်','Price (MMK)':'ဈေးနှုန်း (ကျပ်)','Area (sqft)':'ဧရိယာ (စတုရန်းပေ)','Bedrooms':'အိပ်ခန်း','Bathrooms':'ရေချိုးခန်း','Image URLs (one per line)':'ပုံလင့်ခ်များ (တစ်ကြောင်းလျှင် တစ်ခု)','Description':'ဖော်ပြချက်','Save draft':'မူကြမ်း သိမ်းရန်','Submit for review':'စစ်ဆေးရန် တင်ပါ','Cancel':'ပယ်ဖျက်ရန်','Edit':'ပြင်ဆင်ရန်','Submit':'တင်ရန်','Approve':'အတည်ပြုရန်','Reject':'ပယ်ချရန်','Reason':'အကြောင်းပြချက်','Confirm rejection':'ပယ်ချမှု အတည်ပြုရန်','User directory':'အသုံးပြုသူ စာရင်း','Edit name':'အမည် ပြင်ဆင်ရန်','Name':'အမည်','Save':'သိမ်းရန်','No listings in this category.':'ဤအမျိုးအစားတွင် စာရင်းမရှိပါ။',
 'pending':'စစ်ဆေးဆဲ','published':'ထုတ်ပြန်ပြီး','rejected':'ပယ်ချပြီး','draft':'မူကြမ်း','sold':'ရောင်းပြီး','rented':'ငှားပြီး','sale':'ရောင်းရန်','rent':'ငှားရန်','apartment':'တိုက်ခန်း','condo':'ကွန်ဒို','house':'အိမ်','land':'မြေကွက်',
 'Mark sold':'ရောင်းပြီးဟု မှတ်ရန်','Mark rented':'ငှားပြီးဟု မှတ်ရန်','Listing saved.':'စာရင်း သိမ်းဆည်းပြီးပါပြီ။','User updated.':'အသုံးပြုသူ ပြင်ဆင်ပြီးပါပြီ။','Complete the required fields with a positive price and area.':'လိုအပ်သောအချက်များနှင့် ဈေးနှုန်း၊ ဧရိယာ အပေါင်းတန်ဖိုးများ ထည့်ပါ။',
 'Address':'လိပ်စာ','beds':'အိပ်ခန်း','baths':'ရေချိုးခန်း','sqft':'စတုရန်းပေ','/ mo':'/ လ','MMK':'ကျပ်'
};
const Context=createContext({lang:'en',t:s=>s,setLang:()=>{}});
export function LanguageProvider({children}){
 const [lang,setLang]=useState(()=>{try{return localStorage.getItem('haven-language')==='my'?'my':'en'}catch{return 'en'}});
 useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem('haven-language',lang)}catch{}},[lang]);
 const t=(s)=>lang==='my'?(my[s]??s):s;
 return <Context.Provider value={{lang,setLang,t}}>{children}</Context.Provider>;
}
export const useLanguage=()=>useContext(Context);
export function LanguageSwitch(){
 const {lang,setLang,t}=useLanguage();
 return <select className="languageswitch" aria-label={t('Language')} value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="my">မြန်မာ</option></select>;
}
